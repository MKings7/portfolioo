export const projects = [
  {
    id: 'whatsapp', title: 'WhatsApp AI Assistant', category: 'Automation',
    summary: 'Instant answers to everyday school questions for parents and students.',
    problem: 'Parents often need the same information at different times of day. Answering each message individually takes staff away from more complex enquiries.',
    build: 'I connected WhatsApp Business to a Python service through webhooks. The service passes incoming questions to a language model and returns a reply in the same conversation.',
    outcome: 'Families can ask routine questions in the app they already use and receive an immediate response.',
    stack: 'Python · WhatsApp Business API · OpenAI / Gemini'
  },
  {
    id: 'analytics', title: 'School Reporting Dashboard', category: 'Data',
    summary: 'A single view of attendance and behaviour trends for school leaders.',
    problem: 'Comparing attendance and behaviour across classes meant piecing together several reports.',
    build: 'I used Python and Pandas to prepare the data, SQL to query records and Google Apps Script to automate recurring reporting tasks.',
    outcome: 'Staff can follow trends over time and identify classes that need attention without rebuilding the report each time.',
    stack: 'Python · Pandas · SQL · Google Apps Script'
  },
  {
    id: 'support', title: 'IT Support Desk', category: 'Web apps',
    summary: 'Priority queues and clear ownership helped cut the ticket backlog by 60%.',
    problem: 'When requests arrive by email, it can be difficult to tell which issues are urgent and who is working on them.',
    build: 'I built a shared queue with priority levels, technician assignments and email notifications. Each request has a visible owner and status.',
    outcome: 'The queue and preventive maintenance together reduced unresolved tickets by 60%.',
    stack: 'PHP · React · MySQL · Next.js'
  },
  {
    id: 'results', title: 'KJSEA Results Automation', category: 'Automation',
    summary: 'A Python workflow for downloading, signing and sending result slips.',
    problem: 'Processing each result slip separately repeats the same download, document preparation and email tasks for every learner.',
    build: 'I used Selenium to drive browser downloads, processed the PDFs with Python and connected the distribution step to email through SMTP.',
    outcome: 'The three steps run as a coordinated workflow, reducing repetitive work during results release.',
    stack: 'Python · Selenium · PyPDF2 · SMTP'
  },
  {
    id: 'portal', title: 'Parent Portal', category: 'Web apps',
    summary: 'School updates and progress reports in one place for families.',
    problem: 'Parents needed a consistent place to find updates and follow their child’s progress.',
    build: 'I created a WordPress portal and connected it to school records through a REST API.',
    outcome: 'Parent engagement increased by 45% after the portal was introduced.',
    stack: 'WordPress · PHP · MySQL · REST API'
  },
  {
    id: 'school', title: 'School Management System', category: 'Web apps',
    summary: 'Connected records, attendance and academic performance tracking.',
    problem: 'Teachers and administrators need to work with the same student records across several daily tasks.',
    build: 'I built web forms for maintaining student records, recording attendance and reviewing academic performance against a shared MySQL database.',
    outcome: 'Staff can move between administrative and academic tasks while keeping a consistent learner record.',
    stack: 'PHP · MySQL · JavaScript · Bootstrap'
  },
  {
    id: 'stock', title: 'Inventory Management', category: 'Data',
    summary: 'An asset register that updates stock levels as items are issued.',
    problem: 'A standalone stock count cannot explain how supplies were used.',
    build: 'I linked usage logs to stock deductions and added reports on the remaining inventory.',
    outcome: 'Each issue updates the balance and leaves a record that staff can review when planning purchases.',
    stack: 'PHP · MySQL · JavaScript · AJAX'
  },
  {
    id: 'goals', title: 'Staff Appraisals', category: 'Web apps',
    summary: 'Staff goals, performance reviews and multi-level approvals.',
    problem: 'A review passes through several hands before approval. Each person needs to know which goals and decisions are theirs to review.',
    build: 'I built role-based views for goal setting, progress tracking and approval at successive levels.',
    outcome: 'Staff and reviewers can follow each goal from the initial agreement to the final assessment.',
    stack: 'PHP · MySQL · JavaScript · Role-based access'
  },
  {
    id: 'courses', title: 'Staff Learning Platform', category: 'Web apps',
    summary: 'Internal training with course progress and completion certificates.',
    problem: 'Staff needed to complete training at their own pace and keep track of completed courses.',
    build: 'I built a React course interface and connected it to a PHP service that records learning progress in MySQL.',
    outcome: 'Staff can resume training and earn a certificate after completing a course.',
    stack: 'React · PHP · MySQL'
  }
]

