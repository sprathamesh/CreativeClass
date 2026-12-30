-- Creative Classes PostgreSQL logical schema starter
-- Version 1.0. Review and adapt in migrations before production.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE tenants (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL,
 slug text NOT NULL UNIQUE, status text NOT NULL DEFAULT 'ACTIVE',
 timezone text NOT NULL DEFAULT 'Asia/Kolkata', created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE branches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 name text NOT NULL, code text NOT NULL, address jsonb, status text NOT NULL DEFAULT 'ACTIVE',
 created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(tenant_id, code), UNIQUE(tenant_id,id)
);
CREATE TABLE users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 email text, normalized_email text, phone text, normalized_phone text,
 password_hash text, status text NOT NULL DEFAULT 'INVITED', last_login_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(tenant_id,id)
);
CREATE UNIQUE INDEX uq_users_tenant_email ON users(tenant_id,normalized_email) WHERE normalized_email IS NOT NULL;
CREATE UNIQUE INDEX uq_users_tenant_phone ON users(tenant_id,normalized_phone) WHERE normalized_phone IS NOT NULL;
CREATE TABLE roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE, name text NOT NULL);
CREATE TABLE user_roles (
 user_id uuid NOT NULL REFERENCES users(id), role_id uuid NOT NULL REFERENCES roles(id),
 tenant_id uuid REFERENCES tenants(id), PRIMARY KEY(user_id,role_id,tenant_id)
);
CREATE TABLE student_profiles (
 user_id uuid PRIMARY KEY REFERENCES users(id), admission_no text, full_name text NOT NULL,
 date_of_birth date, guardian_name text, guardian_phone text, address jsonb
);
CREATE TABLE teacher_profiles (
 user_id uuid PRIMARY KEY REFERENCES users(id), employee_code text, full_name text NOT NULL,
 qualification text, experience_years numeric(5,2), bio text, employment_status text NOT NULL DEFAULT 'ACTIVE'
);
CREATE TABLE teacher_permissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 teacher_user_id uuid NOT NULL REFERENCES users(id), feature_code text NOT NULL,
 granted_by uuid NOT NULL REFERENCES users(id), granted_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(tenant_id,teacher_user_id,feature_code)
);
CREATE TABLE courses (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 title text NOT NULL, board text, class_level text, category text, delivery_mode text,
 status text NOT NULL DEFAULT 'DRAFT', created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(tenant_id,id)
);
CREATE TABLE programmes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 title text NOT NULL, description text, status text NOT NULL DEFAULT 'DRAFT', UNIQUE(tenant_id,id)
);
CREATE TABLE programme_courses (
 programme_id uuid NOT NULL REFERENCES programmes(id), course_id uuid NOT NULL REFERENCES courses(id),
 sort_order integer NOT NULL DEFAULT 0, PRIMARY KEY(programme_id,course_id)
);
CREATE TABLE batches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 branch_id uuid NOT NULL REFERENCES branches(id), course_id uuid REFERENCES courses(id),
 programme_id uuid REFERENCES programmes(id), name text NOT NULL, academic_year text,
 start_date date, end_date date, status text NOT NULL DEFAULT 'PLANNED',
 CHECK ((course_id IS NOT NULL)::int + (programme_id IS NOT NULL)::int = 1), UNIQUE(tenant_id,id)
);
CREATE TABLE batch_teachers (
 batch_id uuid NOT NULL REFERENCES batches(id), teacher_user_id uuid NOT NULL REFERENCES users(id),
 assigned_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(batch_id,teacher_user_id)
);
CREATE TABLE enrolments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 student_user_id uuid NOT NULL REFERENCES users(id), course_id uuid REFERENCES courses(id),
 programme_id uuid REFERENCES programmes(id), batch_id uuid REFERENCES batches(id),
 status text NOT NULL DEFAULT 'PENDING', enrolled_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((course_id IS NOT NULL)::int + (programme_id IS NOT NULL)::int = 1), UNIQUE(tenant_id,id)
);
CREATE INDEX ix_enrolments_student_status ON enrolments(tenant_id,student_user_id,status);
CREATE TABLE fee_plans (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 name text NOT NULL, course_id uuid REFERENCES courses(id), programme_id uuid REFERENCES programmes(id),
 batch_id uuid REFERENCES batches(id), total_amount numeric(12,2) NOT NULL CHECK(total_amount>=0),
 currency char(3) NOT NULL DEFAULT 'INR', status text NOT NULL DEFAULT 'ACTIVE', UNIQUE(tenant_id,id)
);
CREATE TABLE fee_components (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), fee_plan_id uuid NOT NULL REFERENCES fee_plans(id),
 component_type text NOT NULL, amount numeric(12,2) NOT NULL CHECK(amount>=0), due_rule jsonb
);
CREATE TABLE student_fee_assignments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 enrolment_id uuid NOT NULL REFERENCES enrolments(id), fee_plan_id uuid NOT NULL REFERENCES fee_plans(id),
 discount_amount numeric(12,2) NOT NULL DEFAULT 0, penalty_rule jsonb, status text NOT NULL DEFAULT 'ACTIVE'
);
CREATE TABLE invoices (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 enrolment_id uuid NOT NULL REFERENCES enrolments(id), invoice_no text NOT NULL,
 issue_date date NOT NULL, due_date date, total_amount numeric(12,2) NOT NULL CHECK(total_amount>=0),
 status text NOT NULL DEFAULT 'DRAFT', UNIQUE(tenant_id,invoice_no), UNIQUE(tenant_id,id)
);
CREATE TABLE invoice_lines (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), invoice_id uuid NOT NULL REFERENCES invoices(id),
 description text NOT NULL, quantity numeric(10,2) NOT NULL DEFAULT 1,
 unit_amount numeric(12,2) NOT NULL, line_total numeric(12,2) NOT NULL
);
CREATE TABLE payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 invoice_id uuid NOT NULL REFERENCES invoices(id), amount numeric(12,2) NOT NULL CHECK(amount>0),
 method text, gateway text, gateway_ref text, status text NOT NULL DEFAULT 'INITIATED',
 paid_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX uq_payment_gateway_ref ON payments(gateway,gateway_ref) WHERE gateway_ref IS NOT NULL;
CREATE TABLE refunds (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 payment_id uuid NOT NULL REFERENCES payments(id), amount numeric(12,2) NOT NULL CHECK(amount>0),
 reason text, status text NOT NULL DEFAULT 'REQUESTED', processed_at timestamptz
);
CREATE TABLE attendance_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 batch_id uuid NOT NULL REFERENCES batches(id), session_date date NOT NULL, topic text,
 marked_by uuid REFERENCES users(id)
);
CREATE TABLE attendance_records (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), session_id uuid NOT NULL REFERENCES attendance_sessions(id),
 student_user_id uuid NOT NULL REFERENCES users(id), status text NOT NULL,
 marked_at timestamptz NOT NULL DEFAULT now(), UNIQUE(session_id,student_user_id)
);
CREATE TABLE learning_resources (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 title text NOT NULL, resource_type text NOT NULL, storage_key text, external_url text,
 visibility text NOT NULL DEFAULT 'ASSIGNED', uploaded_by uuid NOT NULL REFERENCES users(id)
);
CREATE TABLE resource_assignments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), resource_id uuid NOT NULL REFERENCES learning_resources(id),
 batch_id uuid REFERENCES batches(id), course_id uuid REFERENCES courses(id),
 assigned_by uuid NOT NULL REFERENCES users(id), assigned_at timestamptz NOT NULL DEFAULT now(),
 CHECK(batch_id IS NOT NULL OR course_id IS NOT NULL)
);
CREATE TABLE homework (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 batch_id uuid NOT NULL REFERENCES batches(id), title text NOT NULL, description text,
 due_at timestamptz, created_by uuid NOT NULL REFERENCES users(id)
);
CREATE TABLE homework_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), homework_id uuid NOT NULL REFERENCES homework(id),
 student_user_id uuid NOT NULL REFERENCES users(id), file_key text, submitted_at timestamptz,
 status text NOT NULL DEFAULT 'SUBMITTED'
);
CREATE TABLE exams (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 title text NOT NULL, exam_type text NOT NULL, mode text NOT NULL, duration_minutes integer,
 total_marks numeric(10,2), status text NOT NULL DEFAULT 'DRAFT'
);
CREATE TABLE questions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 question_type text NOT NULL, prompt jsonb NOT NULL, marks numeric(8,2) NOT NULL,
 difficulty text, explanation jsonb
);
CREATE TABLE question_options (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), question_id uuid NOT NULL REFERENCES questions(id),
 option_text jsonb NOT NULL, is_correct boolean NOT NULL DEFAULT false, sort_order integer NOT NULL
);
CREATE TABLE exam_questions (
 exam_id uuid NOT NULL REFERENCES exams(id), question_id uuid NOT NULL REFERENCES questions(id),
 sequence_no integer NOT NULL, marks numeric(8,2), PRIMARY KEY(exam_id,question_id)
);
CREATE TABLE exam_attempts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 exam_id uuid NOT NULL REFERENCES exams(id), student_user_id uuid NOT NULL REFERENCES users(id),
 started_at timestamptz, submitted_at timestamptz, score numeric(10,2), status text NOT NULL DEFAULT 'IN_PROGRESS'
);
CREATE TABLE answers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), attempt_id uuid NOT NULL REFERENCES exam_attempts(id),
 question_id uuid NOT NULL REFERENCES questions(id), selected_option_id uuid REFERENCES question_options(id),
 answer_text jsonb, awarded_marks numeric(8,2), UNIQUE(attempt_id,question_id)
);
CREATE TABLE teacher_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 applicant_name text NOT NULL, email text NOT NULL, phone text, resume_key text,
 status text NOT NULL DEFAULT 'RECEIVED', applied_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE interviews (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), application_id uuid NOT NULL REFERENCES teacher_applications(id),
 scheduled_at timestamptz, mode text, meeting_url text, outcome text, notes text
);
CREATE TABLE notifications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 user_id uuid REFERENCES users(id), channel text NOT NULL, template_code text NOT NULL,
 status text NOT NULL DEFAULT 'QUEUED', sent_at timestamptz
);
CREATE TABLE notification_preferences (
 user_id uuid NOT NULL REFERENCES users(id), channel text NOT NULL, enabled boolean NOT NULL DEFAULT true,
 PRIMARY KEY(user_id,channel)
);
CREATE TABLE cms_pages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 slug text NOT NULL, title text NOT NULL, content_json jsonb NOT NULL,
 published_at timestamptz, status text NOT NULL DEFAULT 'DRAFT', UNIQUE(tenant_id,slug)
);
CREATE TABLE announcements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid NOT NULL REFERENCES tenants(id),
 title text NOT NULL, body text NOT NULL, starts_at timestamptz, ends_at timestamptz,
 status text NOT NULL DEFAULT 'DRAFT'
);
CREATE TABLE audit_logs (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tenant_id uuid REFERENCES tenants(id),
 actor_user_id uuid REFERENCES users(id), action text NOT NULL, entity_type text NOT NULL,
 entity_id uuid, occurred_at timestamptz NOT NULL DEFAULT now(), metadata_json jsonb
);
