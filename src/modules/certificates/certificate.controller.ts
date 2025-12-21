import PDFDocument from 'pdfkit';
import { RequestHandler } from 'express';
import type { AuthRequest } from '../../types/auth-request';
import type { PopulatedUser, PopulatedCourse } from '../../types/populated';

import { Course } from '../courses/course.model';
import { Chapter } from '../courses/chapter.model';
import { ChapterProgress } from '../progress/chapter-progress.model';
import { Certificate } from './certificate.model';

/* ============================
   ISSUE CERTIFICATE (MENTOR)
============================ */
export const issueCertificate: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  if (authReq.user.role !== 'mentor') {
    res
      .status(403)
      .json({ message: 'Only mentors can issue certificates' });
    return;
  }

  const { studentId, courseId } = req.body;
  const mentorId = authReq.user.id;

  const course = await Course.findById(courseId);
  if (!course) {
    res.status(404).json({ message: 'Course not found' });
    return;
  }

  if (course.mentor.toString() !== mentorId) {
    res.status(403).json({ message: 'Not your course' });
    return;
  }

  const totalChapters = await Chapter.countDocuments({ course: courseId });
  const completedChapters = await ChapterProgress.countDocuments({
    student: studentId,
    course: courseId,
    completed: true
  });

  if (totalChapters === 0 || completedChapters !== totalChapters) {
    res.status(400).json({ message: 'Course not completed' });
    return;
  }

  try {
    const certificate = await Certificate.create({
      student: studentId,
      course: courseId,
      issuedBy: mentorId,
      courseVersion: course.courseVersion
    });

    res.status(201).json(certificate);
  } catch (err: any) {
    if (err.code === 11000) {
      res
        .status(400)
        .json({ message: 'Certificate already issued for this version' });
      return;
    }
    res.status(500).json({ message: 'Server error' });
  }
};

/* ============================
   VERIFY CERTIFICATE (PUBLIC)
============================ */
export const verifyCertificate: RequestHandler = async (req, res) => {
  const { verificationCode } = req.params;

  const certificate = await Certificate.findOne({ verificationCode })
    .populate({ path: 'student', select: 'name' })
    .populate({ path: 'course', select: 'title' })
    .populate({ path: 'issuedBy', select: 'name' });

  if (!certificate) {
    res.status(404).json({ message: 'Certificate not found' });
    return;
  }

  const student = certificate.student as unknown as PopulatedUser;
  const course = certificate.course as unknown as PopulatedCourse;
  const issuedBy = certificate.issuedBy as unknown as PopulatedUser;

  res.status(200).json({
    student: student.name,
    course: course.title,
    version: certificate.courseVersion,
    issuedAt: certificate.issuedAt,
    issuedBy: issuedBy.name
  });
};

/* ============================
   DOWNLOAD CERTIFICATE PDF
============================ */
export const downloadCertificatePDF: RequestHandler = async (req, res) => {
  const authReq = req as AuthRequest;

  if (!authReq.user) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const { certificateId } = req.params;

  const certificate = await Certificate.findById(certificateId)
    .populate({ path: 'student', select: 'name' })
    .populate({ path: 'course', select: 'title' })
    .populate({ path: 'issuedBy', select: 'name' });

  if (!certificate) {
    res.status(404).json({ message: 'Certificate not found' });
    return;
  }

  const student = certificate.student as unknown as PopulatedUser;
  const course = certificate.course as unknown as PopulatedCourse;
  const issuedBy = certificate.issuedBy as unknown as PopulatedUser;

  const userId = authReq.user.id;
  const role = authReq.user.role;

  const isStudentOwner = student._id.toString() === userId;
  const isMentorIssuer = issuedBy._id.toString() === userId;
  const isAdmin = role === 'admin';

  if (!isStudentOwner && !isMentorIssuer && !isAdmin) {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }

  const doc = new PDFDocument({ size: 'A4', margin: 50 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename=certificate-${certificate._id}.pdf`
  );

  doc.pipe(res);

  doc.fontSize(24).text('Certificate of Completion', { align: 'center' });
  doc.moveDown(2);

  doc.fontSize(14).text('This certifies that', { align: 'center' });
  doc.moveDown();

  doc.fontSize(20).text(student.name, { align: 'center' });
  doc.moveDown();

  doc.fontSize(14).text('has successfully completed', { align: 'center' });
  doc.moveDown();

  doc.fontSize(18).text(course.title, { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text(`Course Version: ${certificate.courseVersion}`, {
    align: 'center'
  });

  doc.moveDown(2);

  doc.fontSize(12).text(
    `Issued on: ${certificate.issuedAt.toDateString()}`,
    { align: 'center' }
  );

  doc.moveDown();

  doc.text(`Issued by: ${issuedBy.name}`, { align: 'center' });
  doc.moveDown(2);

  doc.fontSize(10).text(
    `Verification Code: ${certificate.verificationCode}`,
    { align: 'center' }
  );

  doc.end();
};
