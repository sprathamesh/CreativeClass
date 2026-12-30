/**
 * Creative Classes — Mongoose model starter
 * TypeScript backend may use equivalent typed schemas. This JavaScript file is a
 * runnable structural reference, not a complete production domain implementation.
 *
 * Mandatory rule: tenantId is required on every tenant-owned model.
 * Never expose raw Model.find(req.query) or trust client-supplied tenantId.
 */
const mongoose = require("mongoose");
const { Schema } = mongoose;
const ObjectId = Schema.Types.ObjectId;

const tenantFields = {
  tenantId: { type: ObjectId, required: true, index: true, immutable: true },
  branchId: { type: ObjectId, default: null, index: true },
  createdBy: { type: ObjectId, ref: "User", default: null },
  updatedBy: { type: ObjectId, ref: "User", default: null },
  status: { type: String, default: "ACTIVE", index: true },
  schemaVersion: { type: Number, default: 1 }
};
const opts = { timestamps: true, strict: "throw", minimize: false };
function model(name, fields, indexes = []) {
  const schema = new Schema({ ...tenantFields, ...fields }, opts);
  for (const [keys, options] of indexes) schema.index(keys, options || {});
  return mongoose.models[name] || mongoose.model(name, schema);
}
const addressSchema = new Schema({
  line1: String, line2: String, city: String, state: String, postalCode: String, country: { type: String, default: "IN" }
}, { _id: false });
const feeLineSchema = new Schema({
  description: { type: String, required: true }, quantity: { type: Number, min: 1, default: 1 },
  unitAmountPaise: { type: Number, min: 0, required: true }, totalAmountPaise: { type: Number, min: 0, required: true }
}, { _id: false });

const Institute = mongoose.models.Institute || mongoose.model("Institute", new Schema({
  name: { type: String, required: true }, slug: { type: String, required: true, unique: true },
  contactEmail: String, contactPhone: String, address: addressSchema, settings: Schema.Types.Mixed,
  status: { type: String, enum: ["ACTIVE","SUSPENDED","ARCHIVED"], default: "ACTIVE" }
}, opts));
const Branch = model("Branch", { code: { type: String, required: true }, name: { type: String, required: true }, address: addressSchema, timezone: { type: String, default: "Asia/Kolkata" } }, [[{tenantId:1,code:1},{unique:true}]]);
const User = model("User", {
  emailNormalized: String, phoneNormalized: String, passwordHash: String, displayName: { type: String, required: true },
  roles: [{ type: String, enum: ["CENTRAL_ADMIN","TEACHER","STUDENT"] }], branchIds: [ObjectId],
  lastLoginAt: Date, authProviderSubject: String
}, [[{tenantId:1,emailNormalized:1},{unique:true,sparse:true}]]);
const StudentProfile = model("StudentProfile", { userId:{type:ObjectId,ref:"User",required:true}, admissionNumber:String, dateOfBirth:Date, guardian:{name:String,phone:String,email:String}, education:Schema.Types.Mixed, consent:Schema.Types.Mixed }, [[{tenantId:1,userId:1},{unique:true}]]);
const TeacherProfile = model("TeacherProfile", { userId:{type:ObjectId,ref:"User",required:true}, staffCode:String, qualifications:[String], subjectIds:[ObjectId], employmentStatus:String, permissions:[String] }, [[{tenantId:1,userId:1},{unique:true}]]);
const Course = model("Course", { code:{type:String,required:true}, title:{type:String,required:true}, board:String, standard:String, subjectIds:[ObjectId], description:String, displayOrder:Number }, [[{tenantId:1,code:1},{unique:true}]]);
const Programme = model("Programme", { code:String, title:{type:String,required:true}, courseIds:[ObjectId], durationMonths:Number, feePlanId:ObjectId }, [[{tenantId:1,code:1},{unique:true,sparse:true}]]);
const Batch = model("Batch", { name:{type:String,required:true}, courseId:{type:ObjectId,ref:"Course"}, programmeId:{type:ObjectId,ref:"Programme"}, academicYear:String, capacity:Number, teacherIds:[ObjectId], schedule:[Schema.Types.Mixed] }, [[{tenantId:1,branchId:1,academicYear:1,status:1}]]);
const Enquiry = model("Enquiry", { applicantName:{type:String,required:true}, email:String, phone:String, source:String, interestCourseId:ObjectId, consent:Schema.Types.Mixed, followUps:[Schema.Types.Mixed] }, [[{tenantId:1,status:1,createdAt:-1}]]);
const Admission = model("Admission", { applicantUserId:ObjectId, studentId:ObjectId, courseId:ObjectId, programmeId:ObjectId, batchId:ObjectId, decisionHistory:[Schema.Types.Mixed], admittedAt:Date }, [[{tenantId:1,status:1,createdAt:-1}]]);
const FeePlan = model("FeePlan", { name:{type:String,required:true}, courseId:ObjectId, programmeId:ObjectId, components:[feeLineSchema], instalments:[Schema.Types.Mixed], effectiveFrom:Date, effectiveTo:Date });
const Invoice = model("Invoice", { invoiceNumber:{type:String,required:true}, studentId:{type:ObjectId,required:true}, admissionId:ObjectId, lineItems:[feeLineSchema], currency:{type:String,default:"INR"}, totalAmountPaise:{type:Number,required:true}, dueAt:Date, paidAmountPaise:{type:Number,default:0} }, [[{tenantId:1,invoiceNumber:1},{unique:true}]]);
const Payment = model("Payment", { invoiceId:{type:ObjectId,ref:"Invoice",required:true}, studentId:ObjectId, gateway:String, gatewayOrderId:String, gatewayPaymentId:String, idempotencyKey:{type:String,required:true}, amountPaise:{type:Number,required:true}, currency:{type:String,default:"INR"}, verifiedAt:Date, gatewayEvent:Schema.Types.Mixed }, [[{tenantId:1,idempotencyKey:1},{unique:true}],[{tenantId:1,gatewayPaymentId:1},{unique:true,sparse:true}]]);
const Attendance = model("Attendance", { batchId:{type:ObjectId,required:true}, sessionKey:{type:String,required:true}, sessionDate:{type:Date,required:true}, subjectId:ObjectId, markedBy:ObjectId, entries:[{studentId:{type:ObjectId,required:true},attendanceStatus:{type:String,enum:["PRESENT","ABSENT","LATE","EXCUSED"],required:true},remarks:String}] }, [[{tenantId:1,batchId:1,sessionKey:1},{unique:true}]]);
const LearningResource = model("LearningResource", { title:{type:String,required:true}, resourceType:String, courseId:ObjectId, batchIds:[ObjectId], s3Bucket:String, s3ObjectKey:String, accessPolicy:Schema.Types.Mixed, publishedAt:Date });
const Exam = model("Exam", { title:{type:String,required:true}, batchIds:[ObjectId], courseId:ObjectId, startsAt:Date, endsAt:Date, durationMinutes:Number, totalMarks:Number, questionIds:[ObjectId], publicationStatus:String });
const Question = model("Question", { subjectId:ObjectId, topic:String, questionType:String, prompt:{type:String,required:true}, options:[Schema.Types.Mixed], answerKey:Schema.Types.Mixed, explanation:String, marks:Number, version:Number });
const ExamAttempt = model("ExamAttempt", { examId:{type:ObjectId,required:true}, studentId:{type:ObjectId,required:true}, attemptNumber:{type:Number,default:1}, startedAt:Date, submittedAt:Date, answers:[Schema.Types.Mixed], score:Number, evaluationStatus:String }, [[{tenantId:1,examId:1,studentId:1,attemptNumber:1},{unique:true}]]);
const Notification = model("Notification", { recipientUserId:ObjectId, channel:String, templateKey:String, payload:Schema.Types.Mixed, providerMessageId:String, deliveryStatus:String, retryCount:{type:Number,default:0}, sentAt:Date });
const AuditLog = model("AuditLog", { actorUserId:ObjectId, action:{type:String,required:true}, resourceType:String, resourceId:ObjectId, requestId:String, safeChanges:Schema.Types.Mixed, sourceIp:String }, [[{tenantId:1,createdAt:-1}]]);

module.exports = { Institute, Branch, User, StudentProfile, TeacherProfile, Course, Programme, Batch,
  Enquiry, Admission, FeePlan, Invoice, Payment, Attendance, LearningResource, Exam, Question,
  ExamAttempt, Notification, AuditLog };

/**
 * SECURITY EXAMPLE (use trusted auth context, never req.body.tenantId):
 * const filter = { _id: validatedId, tenantId: req.auth.tenantId };
 * const doc = await Course.findOne(filter);
 * For branch-scoped records also include branchId in the filter.
 */
