# Project TODO

## Core Features
- [x] Study Path Navigator - Interactive assessment tool
- [x] AI Tools Directory - Cards with links for NotebookLM, Goblin Tools, Gemini, Quizlet
- [ ] Interactive Prompt Builder - Form-based prompt generator (Note: Integrated into Prompt Library)
- [x] Prompt Library - Searchable/filterable templates with copy functionality
- [x] Example Conversation Viewer - Show iterative AI conversations
- [x] Context Engineering Guide - Interactive tutorial
- [x] Downloadable Resources - PDF guides (Context Engineering, Study Progression Checklist, Prompt Templates)
- [x] Two-tier study structure - Foundation Building and Training sections

## Design & Styling
- [x] Elegant visual design with blues and greens color scheme
- [x] Responsive layout for all screen sizes
- [x] Smooth animations and transitions

## Technical Implementation
- [x] Database schema for storing prompts and examples (Using JSON content file)
- [ ] PDF generation for downloadable resources (Placeholder - to be implemented)
- [x] Copy-to-clipboard functionality
- [x] Search and filter functionality for prompt library

## Bug Fixes
- [x] Fix nested anchor tag errors in navigation and card links
- [x] Fix testimonial auto-approval (changed from pending to auto-approve)
- [x] Add query invalidation to refresh testimonials list after submission
- [x] Update success messages to reflect immediate publishing

## New Features
- [x] Mobile hamburger menu with slide-out drawer navigation
- [x] Responsive navigation for all screen sizes
- [x] Search bar in navigation menu
- [x] Search across prompts, tools, pages, and content
- [x] Keyboard shortcut support (Cmd/Ctrl + K)
- [x] Reorganize navigation with grouped structure
- [x] Rename "Context Engineering" to "Guiding AI Conversations"
- [x] Group Study Path Navigator with Foundation and Training
- [x] Group Tools, Prompt Library, and Guiding AI Conversations
- [x] Move Example Conversations to bottom as synthesis section
- [x] Update NotebookLM to include all study type categories
- [x] Add dropdown menus to desktop navigation matching mobile structure
- [x] Create three main navigation groups with dropdowns
- [ ] Review uploaded reference PDFs and extract key information
- [x] Implement PDF generation system using jsPDF
- [x] Create Guiding AI Conversations PDF with APA citations
- [x] Create Study Progression Checklist PDF
- [x] Create AI Ethics in Nursing PDF
- [x] Create Prompt Templates by Study Type PDF
- [x] Create AI Tool Selection Workflow PDFgram PDF
- [ ]- [x] Create NCLEX Practice Question Generator Guide PDFF (with NGN guidelines)
- [ ] Add any additional helpful resources as separate PDFs
- [x] Integrate all PDF downloads into Resources page
- [x] Test all PDF downloads

## BoodleBox Integration
- [x] Research BoodleBox free features and capabilities
- [x] Determine if BoodleBox should replace or complement existing tools
- [x] Add BoodleBox to content-data.json with featured badge
- [x] Create BoodleBox vs Gemini comparison section on AI Tools page
- [x] Add environmental impact callout for BoodleBox
- [ ] Update Prompt Library to mention "BoodleBox or Gemini" (in progress)
- [ ] Update PDFs to include BoodleBox as LLM option (in progress)
- [x] Test BoodleBox integration on website

## Navigation Updates
- [x] Add BoodleBox to Learning Tools dropdown menu

## Professional PDF Generation
- [x] Review pasted content and identify 5 PDF guides
- [x] Create ReportLab Python script with Clinical Mindset Brand design system
- [x] Generate PDF 1: Prompt Templates by Study Type
- [x] Generate PDF 2: AI Ethics in Nursing Practice
- [x] Generate PDF 3: Study Progression Checklist
- [x] Generate PDF 4: NCLEX-Style Practice Question Generator
- [x] Generate PDF 5: Guiding AI Conversations
- [x] Test all PDFs for visual quality and readability
- [x] Generate Tool Selection Workflow PDF (6th resource)

## Study Path Navigator Updates
- [x] Remove questions 4 and 5 from questionnaire
- [x] Update scoring logic to work with 3 questions instead of 5 (automatic - no changes needed)

## Content and UX Updates
- [x] Remove example conversations from Guiding Conversations page (avoid duplication)
- [x] Change "Iterative Refinement" to "Iteration/Refinement" in Examples page
- [x] Change "Socratic Method" to "Learning Through Questioning" in Examples page
- [x] Update Study Path Navigator to recommend NotebookLM and BoodleBox for Training
- [x] Redesign home page with Overview section
- [x] Add Two-Path Approach visual explanation to home page
- [x] Add Featured Tools preview section to home page
- [x] Add "How It Works" process section to home page
- [x] Update home page CTAs to guide users appropriately (CTAs added in How It Works and CTA sections)

## Student Testimonials Page
- [x] Create testimonial data structure with student stories
- [x] Write diverse testimonials covering different study types and tools
- [x] Build Testimonials page component with filtering
- [x] Add testimonials to navigation menu
- [x] Add route for /testimonials in App.tsx
- [x] Test filtering and display functionality

## Testimonial Submission System
- [x] Create testimonials table in database schema
- [x] Run database migration with pnpm db:push
- [x] Create tRPC procedure for submitting testimonials
- [x] Create tRPC procedure for fetching approved testimonials
- [x] Build testimonial submission form component
- [x] Add form validation with zod
- [x] Update Testimonials page to fetch from database
- [x] Remove placeholder testimonials from testimonials-data.json
- [x] Add success message after form submission
- [x] Test form submission and database storage

## Email Notifications
- [x] Delete test testimonial from database
- [x] Implement email notification when testimonials are submitted
- [x] Configure email to send to galen.aquaculturee@gmail.com
- [x] Test email notification functionality

## Admin Testimonials Management
- [x] Create admin testimonials page at /admin/testimonials
- [x] Add owner-only access protection
- [x] Create delete testimonial tRPC procedure
- [x] Add delete button for each testimonial
- [x] Test delete functionality

## Study Path Navigator Updates
- [x] Convert existing questions to yes/no format
- [x] Remove "ready for training" and "focus on foundation" notes
- [x] Design 3-5 additional assessment questions
- [x] Update scoring logic for yes/no answers (no changes needed - still uses foundation/training weight)
- [x] Test navigator with new questions
