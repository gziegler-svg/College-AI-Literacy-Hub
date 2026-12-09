import { PDFConfig } from './pdfGenerator';

export const guidingAIConversationsPDF: PDFConfig = {
  title: 'Guiding AI Conversations for Nursing Students',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'Artificial intelligence tools like Gemini, ChatGPT, and Claude can be powerful study partners for nursing students when used thoughtfully. However, the quality of AI assistance depends entirely on how you guide the conversation. This guide teaches you six core principles for effective AI interaction, grounded in professional nursing standards and educational best practices.',
    },
    {
      type: 'heading',
      content: '1. Provide Rich Context',
    },
    {
      type: 'paragraph',
      content: 'AI models lack real-world experience and cannot understand your specific situation without context. Always begin conversations by explaining your learning stage, goals, and constraints. For example, rather than asking "Explain heart failure," provide context: "I\'m a senior nursing student preparing for my medical-surgical exam. I understand the basic pathophysiology of heart failure but struggle with differentiating left-sided from right-sided symptoms in clinical scenarios."',
    },
    {
      type: 'paragraph',
      content: 'Context helps AI tailor responses to your knowledge level and learning objectives. The American Nurses Association emphasizes that technology should support patient-centered care, and similarly, AI should support learner-centered education (American Nurses Association, 2022).',
    },
    {
      type: 'heading',
      content: '2. Iterate and Refine',
    },
    {
      type: 'paragraph',
      content: 'Effective AI conversations are rarely one-and-done exchanges. Think of AI as a study partner who needs clarification and feedback. If the first response is too complex, ask for simplification. If it\'s too basic, request deeper analysis. If it misses key nursing considerations, redirect the conversation.',
    },
    {
      type: 'paragraph',
      content: 'Example iteration: Start with "Explain diabetic ketoacidosis," then follow up with "Now focus specifically on nursing interventions during the first hour of treatment," and finally "What are the priority assessments according to the ABCs framework?" Each iteration builds on the previous response, creating a customized learning experience.',
    },
    {
      type: 'heading',
      content: '3. Specify Output Format',
    },
    {
      type: 'paragraph',
      content: 'AI can present information in numerous formats. Be explicit about how you want information structured. Request comparison tables for similar conditions, flowcharts for decision-making processes, or case scenarios for application practice.',
    },
    {
      type: 'bullet',
      content: [
        'For memorization: "Create a table comparing the five types of shock with causes, symptoms, and first-line treatments"',
        'For application: "Write a case scenario involving a postoperative patient with complications, then ask me questions about priority interventions"',
        'For critical thinking: "Present a clinical judgment scenario using the NCSBN Clinical Judgment Model with cues, hypotheses, and actions"',
      ],
    },
    {
      type: 'heading',
      content: '4. Request Evidence and Sources',
    },
    {
      type: 'paragraph',
      content: 'AI can generate confident-sounding but incorrect information, a phenomenon called "hallucination." Always ask AI to cite sources, explain reasoning, or reference clinical guidelines. While AI-generated citations should be verified, this practice encourages more grounded responses and helps you develop critical evaluation skills.',
    },
    {
      type: 'paragraph',
      content: 'The AAC&U Student Guide to AI emphasizes that students must verify all AI output and challenge responses by requiring justification with sources and data (Elon University & Association of American Colleges and Universities, 2025). This is especially critical in nursing, where patient safety depends on accurate information.',
    },
    {
      type: 'heading',
      content: '5. Maintain Your Role as Primary Thinker',
    },
    {
      type: 'paragraph',
      content: 'AI should augment your thinking, not replace it. The NCSBN emphasizes that AI does not replace nursing judgment, critical thinking, or decision-making skills (Riley, 2024). Use AI to explore ideas, test your understanding, and generate practice scenarios—but always engage your own critical thinking.',
    },
    {
      type: 'paragraph',
      content: 'Avoid asking AI to write complete care plans or answer exam questions for you. Instead, write your own first, then ask AI to critique your work or identify gaps. This approach develops your clinical reasoning while leveraging AI as a feedback tool.',
    },
    {
      type: 'heading',
      content: '6. Recognize AI Limitations',
    },
    {
      type: 'paragraph',
      content: 'AI models have significant limitations in healthcare contexts. They lack clinical experience, cannot assess patients, may perpetuate biases present in training data, and cannot replace human judgment. The ANA Code of Ethics clarifies that nurses remain accountable for all decisions, even when using AI systems (American Nurses Association, 2022).',
    },
    {
      type: 'bullet',
      content: [
        'AI cannot understand nuance, irony, or complex metaphors',
        'AI training data may be outdated or incomplete',
        'AI may reflect biases that perpetuate health disparities',
        'AI cannot replace the therapeutic nurse-patient relationship',
        'AI should never be used for actual patient care decisions during clinical practice',
      ],
    },
    {
      type: 'heading',
      content: 'Ethical Considerations',
    },
    {
      type: 'paragraph',
      content: 'When using AI for nursing education, always maintain academic integrity. Never submit AI-generated work as your own. Follow your institution\'s policies on AI use. Be transparent about how AI contributed to your learning. Remember that the goal is to develop your own competence, not to outsource your thinking.',
    },
    {
      type: 'paragraph',
      content: 'The work you submit must be authentically yours. Using AI to augment learning is appropriate; copying AI output verbatim is academic dishonesty (Elon University & Association of American Colleges and Universities, 2025).',
    },
    {
      type: 'heading',
      content: 'References',
    },
    {
      type: 'citation',
      content: 'American Nurses Association. (2022). The ethical use of artificial intelligence in nursing practice. https://www.nursingworld.org/',
    },
    {
      type: 'citation',
      content: 'Elon University & Association of American Colleges and Universities. (2025). AI-U student guide to artificial intelligence 2025. https://www.studentguidetoAI.org',
    },
    {
      type: 'citation',
      content: 'Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. Leader to Leader, Spring 2024. National Council of State Boards of Nursing. https://www.ncsbn.org/',
    },
  ],
};

export const studyProgressionChecklistPDF: PDFConfig = {
  title: 'Study Progression Checklist for Nursing Students',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'This checklist guides you through a structured progression from foundational knowledge to advanced clinical reasoning. Use it to assess your readiness to move from memorization and understanding to application and critical thinking.',
    },
    {
      type: 'heading',
      content: 'Foundation Building Phase',
    },
    {
      type: 'subheading',
      content: 'Memorization Stage',
    },
    {
      type: 'paragraph',
      content: 'Check off each item as you complete it:',
    },
    {
      type: 'bullet',
      content: [
        '☐ I can define key terms and concepts in my own words',
        '☐ I have created flashcards or used spaced repetition for essential facts',
        '☐ I can recall normal lab values without reference materials',
        '☐ I have memorized medication classifications and key examples',
        '☐ I can list signs and symptoms of major conditions',
        '☐ I understand basic anatomical structures and physiological processes',
      ],
    },
    {
      type: 'subheading',
      content: 'Deep Learning Stage',
    },
    {
      type: 'bullet',
      content: [
        '☐ I can explain the pathophysiology behind disease processes',
        '☐ I understand why certain symptoms occur, not just what they are',
        '☐ I can connect concepts across body systems',
        '☐ I have used AI to explore "why" and "how" questions',
        '☐ I can teach the concept to someone else',
        '☐ I understand the rationale behind nursing interventions',
      ],
    },
    {
      type: 'heading',
      content: 'Training Your Brain Phase',
    },
    {
      type: 'paragraph',
      content: 'Move to this phase only after completing Foundation Building. The NCSBN emphasizes that nurses must develop critical thinking and clinical judgment skills, not just memorize information (Riley, 2024).',
    },
    {
      type: 'subheading',
      content: 'Application Stage',
    },
    {
      type: 'bullet',
      content: [
        '☐ I can apply knowledge to patient scenarios',
        '☐ I have practiced writing care plans using real or simulated cases',
        '☐ I can identify appropriate nursing interventions for specific situations',
        '☐ I have used AI to generate practice scenarios',
        '☐ I can explain my clinical reasoning process',
        '☐ I understand how to prioritize multiple patient needs',
      ],
    },
    {
      type: 'subheading',
      content: 'Critical Thinking Stage',
    },
    {
      type: 'bullet',
      content: [
        '☐ I can analyze complex clinical situations with multiple variables',
        '☐ I recognize when additional assessment data is needed',
        '☐ I can differentiate between similar conditions based on subtle cues',
        '☐ I have practiced Next Generation NCLEX (NGN) style questions',
        '☐ I can justify my clinical decisions using evidence',
        '☐ I understand the Scope of Practice Decision-Making Framework',
      ],
    },
    {
      type: 'heading',
      content: 'Readiness Indicators',
    },
    {
      type: 'paragraph',
      content: 'You are ready to progress from Foundation Building to Training when:',
    },
    {
      type: 'bullet',
      content: [
        'You can explain concepts without looking at notes',
        'You understand the "why" behind facts, not just the facts themselves',
        'You feel confident with basic terminology and definitions',
        'You can make connections between related concepts',
        'You are asking deeper questions about application',
      ],
    },
    {
      type: 'paragraph',
      content: 'You are ready for exam success when:',
    },
    {
      type: 'bullet',
      content: [
        'You can work through case scenarios independently',
        'You recognize patterns in clinical presentations',
        'You can prioritize interventions using frameworks like ABCs or Maslow',
        'You understand when to escalate concerns to providers',
        'You can think critically about complex, ambiguous situations',
      ],
    },
    {
      type: 'heading',
      content: 'Using AI at Each Stage',
    },
    {
      type: 'bullet',
      content: [
        'Memorization: Use Quizlet or AI-generated flashcards for spaced repetition',
        'Deep Learning: Ask AI "why" and "how" questions; request explanations of mechanisms',
        'Application: Request case scenarios and practice care planning',
        'Critical Thinking: Work through NGN-style questions and clinical judgment exercises',
      ],
    },
    {
      type: 'heading',
      content: 'References',
    },
    {
      type: 'citation',
      content: 'National Council of State Boards of Nursing. (2016). Scope of practice decision-making framework. https://www.ncsbn.org/',
    },
    {
      type: 'citation',
      content: 'Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. Leader to Leader, Spring 2024. National Council of State Boards of Nursing. https://www.ncsbn.org/',
    },
  ],
};

export const aiEthicsPDF: PDFConfig = {
  title: 'AI Ethics in Nursing Practice',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'As future nurses, you will encounter artificial intelligence throughout your career—from clinical decision support systems to AI-powered diagnostics. Understanding the ethical implications of AI is essential for safe, compassionate, patient-centered care. This guide outlines key ethical principles for AI use in nursing, grounded in the ANA Code of Ethics and professional standards.',
    },
    {
      type: 'heading',
      content: 'Core Ethical Principles',
    },
    {
      type: 'subheading',
      content: '1. AI as Adjunct, Not Replacement',
    },
    {
      type: 'paragraph',
      content: 'The American Nurses Association is clear: AI does not replace nursing skills, judgment, or decision-making. Systems and technologies that assist in clinical practice are adjunct to, not replacements for, the nurse\'s knowledge and skill (American Nurses Association, 2022). Nurses remain accountable for all decisions made and actions taken, even when using AI systems.',
    },
    {
      type: 'paragraph',
      content: 'In your studies, this means AI should support your learning, not do your thinking for you. In clinical practice, it means you must critically evaluate all AI recommendations and maintain professional judgment.',
    },
    {
      type: 'subheading',
      content: '2. Patient-Centered Care Above All',
    },
    {
      type: 'paragraph',
      content: 'AI integration must not compromise the nature of human interactions central to nursing. While AI might replace mechanical tasks like medication dispensing, it should never diminish the frequency of physical touch and nurturing behaviors that patients perceive as caring (American Nurses Association, 2022).',
    },
    {
      type: 'paragraph',
      content: 'Consider how technology shapes the nurse-patient relationship. Ensure efficiency gains are directed at activities that support or enhance caring for patients\' physical, emotional, and cognitive needs.',
    },
    {
      type: 'subheading',
      content: '3. Justice, Fairness, and Equity',
    },
    {
      type: 'paragraph',
      content: 'AI systems can perpetuate and amplify existing biases. Population-level data mined from domains with significant systemic racism and bias will carry this same bias into implementation, contrary to ethical nursing practice (American Nurses Association, 2022).',
    },
    {
      type: 'bullet',
      content: [
        'Recognize and call out disparities in AI programming and outputs',
        'Consider how AI recommendations might affect vulnerable populations differently',
        'Advocate for fair access to AI technologies',
        'Question AI outputs that seem to favor certain demographics',
        'Promote diversity, equity, and inclusion in emerging technology',
      ],
    },
    {
      type: 'subheading',
      content: '4. Privacy and Confidentiality',
    },
    {
      type: 'paragraph',
      content: 'Nurses must maintain vigilance regarding any use of AI that could breach obligations to protect patients\' rights to privacy and confidentiality (American Nurses Association, 2022). This includes:',
    },
    {
      type: 'bullet',
      content: [
        'Never entering patient information into public AI systems',
        'Understanding data collection and usage policies',
        'Protecting personal health information in all AI interactions',
        'Being aware of how AI systems store and share data',
        'Educating patients about AI use in their care',
      ],
    },
    {
      type: 'heading',
      content: 'Methodological Considerations',
    },
    {
      type: 'paragraph',
      content: 'Ethical concerns about AI exist throughout its development, design, testing, and integration. The methodology used has critical importance in ethical application (American Nurses Association, 2022):',
    },
    {
      type: 'bullet',
      content: [
        'Development and Design: AI performance is only as good as the data used to develop it',
        'Reliability: Pattern recognition does not necessarily mean it is meaningful; reproducibility and external validity must be significant',
        'Integration: Responsibility for appropriate use requires traceability to ensure ongoing evaluation',
      ],
    },
    {
      type: 'heading',
      content: 'Academic Integrity in AI Use',
    },
    {
      type: 'paragraph',
      content: 'The work you turn in must be authentically yours. Copying AI-produced content verbatim and representing it as your own is cheating (Elon University & Association of American Colleges and Universities, 2025). Ethical AI use in nursing education means:',
    },
    {
      type: 'bullet',
      content: [
        'Always remaining the primary author of your work',
        'Using AI to augment learning, not replace thinking',
        'Being honest and transparent about AI contributions',
        'Following institutional policies on AI use',
        'Citing AI use appropriately in assignments',
      ],
    },
    {
      type: 'heading',
      content: 'Broader Societal Issues',
    },
    {
      type: 'paragraph',
      content: 'As nursing professionals, consider these wider ethical implications (Elon University & Association of American Colleges and Universities, 2025):',
    },
    {
      type: 'bullet',
      content: [
        'Job loss and economic shifts from AI automation',
        'Over-reliance on AI diminishing human capabilities',
        'Digital divides creating unequal access to AI benefits',
        'Risks to civil and political rights through surveillance',
        'Global AI power imbalances between nations',
        'Environmental impact of AI energy demands',
        'Loss of human control over AI systems',
      ],
    },
    {
      type: 'heading',
      content: 'Your Responsibilities as a Future Nurse',
    },
    {
      type: 'bullet',
      content: [
        'Be informed about AI so you can educate patients and families',
        'Contribute to policy development for ethical AI use',
        'Advocate for AI governance frameworks',
        'Engage in research on AI benefits and risks',
        'Put forth measures ensuring accountability for safe AI use',
        'Exercise caution and ask questions about AI recommendations',
      ],
    },
    {
      type: 'paragraph',
      content: 'Integration of AI in practice must not alter the goals of patient care. Compassion, trust, and caring are foundational principles in the nurse-patient relationship. AI must be adopted within these nursing and ethical care elements so that nursing practice remains relevant in the changing landscape (American Nurses Association, 2022).',
    },
    {
      type: 'heading',
      content: 'References',
    },
    {
      type: 'citation',
      content: 'American Nurses Association. (2022). The ethical use of artificial intelligence in nursing practice. https://www.nursingworld.org/',
    },
    {
      type: 'citation',
      content: 'Elon University & Association of American Colleges and Universities. (2025). AI-U student guide to artificial intelligence 2025. https://www.studentguidetoAI.org',
    },
  ],
};

// Continue with remaining PDFs in next message due to length

export const promptTemplatesPDF: PDFConfig = {
  title: 'Prompt Templates by Study Type',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'This collection of prompt templates helps you interact effectively with AI tools at different stages of your learning journey. Templates are organized by study type and include customization guidance.',
    },
    {
      type: 'heading',
      content: 'Foundation Building: Memorization',
    },
    {
      type: 'subheading',
      content: 'Template 1: Flashcard Generation',
    },
    {
      type: 'paragraph',
      content: '"I\'m studying [TOPIC] for my [COURSE] exam. Create 20 flashcards covering [SPECIFIC CONTENT]. Format each as: Front: [question/term], Back: [answer/definition]. Focus on the most clinically relevant information."',
    },
    {
      type: 'subheading',
      content: 'Template 2: Memory Aids',
    },
    {
      type: 'paragraph',
      content: '"Help me create mnemonics for remembering [LIST OF ITEMS]. Make them nursing-specific and easy to recall. Explain each mnemonic so I understand the connections."',
    },
    {
      type: 'subheading',
      content: 'Template 3: Comparison Tables',
    },
    {
      type: 'paragraph',
      content: '"Create a comparison table for [SIMILAR CONDITIONS/MEDICATIONS]. Include columns for: definition, causes, key symptoms, diagnostic findings, and first-line treatments. Highlight the main differences."',
    },
    {
      type: 'heading',
      content: 'Foundation Building: Deep Learning',
    },
    {
      type: 'subheading',
      content: 'Template 4: Mechanism Explanation',
    },
    {
      type: 'paragraph',
      content: '"I understand that [CONDITION] causes [SYMPTOM], but I don\'t understand why. Explain the pathophysiological mechanism step-by-step, starting from [INITIAL CAUSE] and ending with [FINAL EFFECT]. Use analogies if helpful."',
    },
    {
      type: 'subheading',
      content: 'Template 5: Concept Connections',
    },
    {
      type: 'paragraph',
      content: '"Explain how [CONCEPT A] relates to [CONCEPT B] in the context of [BODY SYSTEM/CONDITION]. Help me see the bigger picture and understand why these concepts are taught together."',
    },
    {
      type: 'subheading',
      content: 'Template 6: Rationale Deep Dive',
    },
    {
      type: 'paragraph',
      content: '"Why do we use [INTERVENTION] for patients with [CONDITION]? Explain the scientific rationale, expected outcomes, and potential complications if this intervention is not performed."',
    },
    {
      type: 'heading',
      content: 'Training Your Brain: Application',
    },
    {
      type: 'subheading',
      content: 'Template 7: Case Scenario Practice',
    },
    {
      type: 'paragraph',
      content: '"Create a realistic patient scenario involving [CONDITION/SITUATION]. Include patient history, current symptoms, vital signs, and lab values. Then ask me to: 1) Identify priority assessments, 2) Develop a care plan, 3) Determine appropriate interventions. Provide feedback on my responses."',
    },
    {
      type: 'subheading',
      content: 'Template 8: Intervention Planning',
    },
    {
      type: 'paragraph',
      content: '"A patient presents with [SYMPTOMS]. What nursing interventions should I consider? For each intervention, explain: the rationale, expected outcome, and how to evaluate effectiveness. Prioritize using the ABCs framework."',
    },
    {
      type: 'subheading',
      content: 'Template 9: SBAR Practice',
    },
    {
      type: 'paragraph',
      content: '"Generate a patient scenario where I need to call the physician. Provide the patient information, then have me practice writing an SBAR communication. Give me feedback on completeness and clarity."',
    },
    {
      type: 'heading',
      content: 'Training Your Brain: Critical Thinking',
    },
    {
      type: 'subheading',
      content: 'Template 10: Priority Setting',
    },
    {
      type: 'paragraph',
      content: '"I have four patients: [BRIEF DESCRIPTION OF EACH]. Help me prioritize who to see first and explain your reasoning using frameworks like ABCs, Maslow\'s hierarchy, or acute vs. chronic needs. Then critique my prioritization."',
    },
    {
      type: 'subheading',
      content: 'Template 11: Clinical Judgment',
    },
    {
      type: 'paragraph',
      content: '"Create an NGN-style clinical judgment scenario using the NCSBN model. Include: 1) Recognize Cues (patient data), 2) Analyze Cues (what\'s relevant?), 3) Prioritize Hypotheses (what\'s happening?), 4) Generate Solutions (what should I do?), 5) Take Action, 6) Evaluate Outcomes. Walk me through each step."',
    },
    {
      type: 'subheading',
      content: 'Template 12: Differential Diagnosis',
    },
    {
      type: 'paragraph',
      content: '"A patient presents with [SYMPTOMS]. What are three possible conditions this could indicate? For each, explain: distinguishing features, additional assessments needed, and how I would differentiate between them as a nurse."',
    },
    {
      type: 'heading',
      content: 'Customization Tips',
    },
    {
      type: 'bullet',
      content: [
        'Replace [BRACKETS] with your specific content',
        'Add your knowledge level (e.g., "I\'m a first-semester student" vs. "I\'m preparing for NCLEX")',
        'Specify your learning style (visual, verbal, kinesthetic)',
        'Request specific formats (tables, flowcharts, bullet points)',
        'Ask for examples relevant to your clinical rotation',
        'Follow up with "Can you make this simpler?" or "Can you go deeper?" as needed',
      ],
    },
    {
      type: 'heading',
      content: 'Iteration Examples',
    },
    {
      type: 'paragraph',
      content: 'Start broad, then narrow:',
    },
    {
      type: 'bullet',
      content: [
        'First: "Explain heart failure"',
        'Then: "Focus on left-sided vs. right-sided symptoms"',
        'Finally: "Create a case scenario where I have to differentiate between them"',
      ],
    },
    {
      type: 'paragraph',
      content: 'Build on previous responses:',
    },
    {
      type: 'bullet',
      content: [
        'First: "What are the signs of hyperglycemia?"',
        'Then: "Why does polyuria occur in hyperglycemia?"',
        'Finally: "What nursing interventions address polyuria in diabetic patients?"',
      ],
    },
  ],
};

export const toolSelectionWorkflowPDF: PDFConfig = {
  title: 'AI Tool Selection Workflow for Nursing Students',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'Different AI tools excel at different tasks. This workflow helps you select the right tool for your current learning need, maximizing efficiency and effectiveness.',
    },
    {
      type: 'heading',
      content: 'Decision Tree: Which Tool Should I Use?',
    },
    {
      type: 'subheading',
      content: 'Start Here: What is your primary goal?',
    },
    {
      type: 'paragraph',
      content: '→ If MEMORIZING facts, terms, or lists → Use Quizlet',
    },
    {
      type: 'bullet',
      content: [
        'Best for: Flashcards, spaced repetition, quick recall',
        'Examples: Lab values, medication names, anatomy terms',
        'Why: Proven spaced repetition algorithm optimizes retention',
      ],
    },
    {
      type: 'paragraph',
      content: '→ If UNDERSTANDING complex concepts or mechanisms → Use NotebookLM',
    },
    {
      type: 'bullet',
      content: [
        'Best for: Converting textbook chapters into audio summaries, creating study guides from lecture notes',
        'Examples: Pathophysiology explanations, disease processes',
        'Why: Transforms dense text into conversational audio for multisensory learning',
      ],
    },
    {
      type: 'paragraph',
      content: '→ If APPLYING knowledge to scenarios → Use Gemini',
    },
    {
      type: 'bullet',
      content: [
        'Best for: Case scenarios, care planning, clinical reasoning practice',
        'Examples: Patient simulations, intervention selection, priority setting',
        'Why: Conversational interface allows iterative scenario building',
      ],
    },
    {
      type: 'paragraph',
      content: '→ If ORGANIZING tasks or breaking down complex projects → Use Goblin Tools',
    },
    {
      type: 'bullet',
      content: [
        'Best for: Breaking assignments into steps, managing study time, simplifying complex instructions',
        'Examples: Research paper planning, clinical prep checklists',
        'Why: Specifically designed to reduce cognitive overwhelm',
      ],
    },
    {
      type: 'heading',
      content: 'Tool Combinations for Maximum Effectiveness',
    },
    {
      type: 'subheading',
      content: 'Combination 1: Deep Learning Pathway',
    },
    {
      type: 'bullet',
      content: [
        'Step 1: Upload textbook chapter to NotebookLM → Listen to audio summary',
        'Step 2: Use Gemini to ask "why" and "how" questions about concepts',
        'Step 3: Create flashcards in Quizlet for key terms and facts',
        'Result: Multi-modal learning with understanding before memorization',
      ],
    },
    {
      type: 'subheading',
      content: 'Combination 2: Exam Preparation Pathway',
    },
    {
      type: 'bullet',
      content: [
        'Step 1: Use Goblin Tools to break down study topics into manageable chunks',
        'Step 2: Use Gemini to generate practice questions for each chunk',
        'Step 3: Use Quizlet for final review of high-priority facts',
        'Result: Structured, comprehensive exam preparation',
      ],
    },
    {
      type: 'subheading',
      content: 'Combination 3: Clinical Application Pathway',
    },
    {
      type: 'bullet',
      content: [
        'Step 1: Use NotebookLM to review clinical guidelines or protocols',
        'Step 2: Use Gemini to generate patient scenarios applying those protocols',
        'Step 3: Use Goblin Tools to create clinical prep checklist',
        'Result: Theory-to-practice integration with organized preparation',
      ],
    },
    {
      type: 'heading',
      content: 'Tool-Specific Best Practices',
    },
    {
      type: 'subheading',
      content: 'NotebookLM',
    },
    {
      type: 'bullet',
      content: [
        'Upload multiple sources (textbook + lecture notes + guidelines) for comprehensive summaries',
        'Use audio feature while commuting, exercising, or doing chores',
        'Ask follow-up questions to clarify confusing sections',
        'Create separate notebooks for different courses or topics',
      ],
    },
    {
      type: 'subheading',
      content: 'Gemini',
    },
    {
      type: 'bullet',
      content: [
        'Start conversations with context about your knowledge level',
        'Use iterative prompting to refine responses',
        'Request specific formats (tables, flowcharts, case scenarios)',
        'Always verify clinical information with authoritative sources',
      ],
    },
    {
      type: 'subheading',
      content: 'Quizlet',
    },
    {
      type: 'bullet',
      content: [
        'Use "Learn" mode for initial exposure, "Test" mode for assessment',
        'Enable spaced repetition to optimize retention',
        'Create sets for specific exams, then combine for comprehensive review',
        'Use images for anatomy and visual concepts',
      ],
    },
    {
      type: 'subheading',
      content: 'Goblin Tools',
    },
    {
      type: 'bullet',
      content: [
        'Use "Magic ToDo" to break down overwhelming assignments',
        'Use "Formalizer" to convert casual notes into professional language',
        'Use "Estimator" to plan realistic study schedules',
        'Use "Compiler" to organize scattered thoughts into coherent outlines',
      ],
    },
    {
      type: 'heading',
      content: 'When NOT to Use AI Tools',
    },
    {
      type: 'bullet',
      content: [
        'During exams or assessments (unless explicitly permitted)',
        'For actual patient care decisions in clinical settings',
        'When institutional policy prohibits AI use',
        'As a substitute for reading assigned materials',
        'To generate work you submit as entirely your own',
      ],
    },
    {
      type: 'heading',
      content: 'Quick Reference Guide',
    },
    {
      type: 'paragraph',
      content: 'Memorization → Quizlet | Understanding → NotebookLM | Application → Gemini | Organization → Goblin Tools | Critical Thinking → Gemini + NotebookLM | Exam Prep → All tools in sequence',
    },
  ],
};

export const nclexPracticeGuidePDF: PDFConfig = {
  title: 'NCLEX-Style Practice Question Generator Guide',
  footer: 'AI Study Guide for Nursing Students',
  sections: [
    {
      type: 'paragraph',
      content: 'The Next Generation NCLEX (NGN) emphasizes clinical judgment and decision-making, not just recall. This guide teaches you how to use AI to generate high-quality practice questions aligned with NCSBN standards, helping you develop the critical thinking skills essential for exam success and safe practice.',
    },
    {
      type: 'heading',
      content: 'Understanding the NCSBN Clinical Judgment Model',
    },
    {
      type: 'paragraph',
      content: 'The NCSBN Clinical Judgment Measurement Model (NCJMM) forms the foundation of NGN questions. It includes six cognitive skills (Riley, 2024):',
    },
    {
      type: 'bullet',
      content: [
        'Recognize Cues: Identify relevant and important patient data',
        'Analyze Cues: Organize and link recognized cues to the patient\'s condition',
        'Prioritize Hypotheses: Evaluate and rank hypotheses according to priority',
        'Generate Solutions: Identify expected outcomes and use hypotheses to define a set of interventions',
        'Take Action: Implement the solution(s) that address the highest priorities',
        'Evaluate Outcomes: Compare observed outcomes with expected outcomes',
      ],
    },
    {
      type: 'heading',
      content: 'NGN Question Types',
    },
    {
      type: 'paragraph',
      content: 'NGN includes several new item types beyond traditional multiple choice:',
    },
    {
      type: 'bullet',
      content: [
        'Extended Multiple Response: Select all that apply with specific number required',
        'Extended Drag and Drop: Organize items in order of priority',
        'Cloze (Drop-Down): Select correct options from dropdown menus within text',
        'Enhanced Hot Spot: Select areas on images or charts',
        'Matrix/Grid: Make multiple selections across rows and columns',
        'Bow-Tie: Identify condition, actions, and parameters to monitor',
      ],
    },
    {
      type: 'heading',
      content: 'Prompt Templates for NGN Practice Questions',
    },
    {
      type: 'subheading',
      content: 'Template 1: Recognize Cues Question',
    },
    {
      type: 'paragraph',
      content: '"Create an NGN-style \'Recognize Cues\' question about [CONDITION]. Provide a patient scenario with history, current presentation, vital signs, and lab values. Include both relevant and irrelevant data. Ask me to select the [NUMBER] findings that require immediate follow-up. Format as an extended multiple response question."',
    },
    {
      type: 'subheading',
      content: 'Template 2: Analyze Cues Question',
    },
    {
      type: 'paragraph',
      content: '"Generate an \'Analyze Cues\' question for a patient with [CONDITION]. Present assessment data and ask me to determine which findings are: 1) Consistent with the condition, 2) Unrelated to the condition, 3) Contraindicated findings. Use a matrix format."',
    },
    {
      type: 'subheading',
      content: 'Template 3: Prioritize Hypotheses Question',
    },
    {
      type: 'paragraph',
      content: '"Create a \'Prioritize Hypotheses\' question where a patient presents with [SYMPTOMS]. Provide 5-6 possible conditions and ask me to rank them from most to least likely based on the clinical data. Use drag-and-drop format. Explain the rationale for the correct prioritization."',
    },
    {
      type: 'subheading',
      content: 'Template 4: Generate Solutions Question',
    },
    {
      type: 'paragraph',
      content: '"Develop a \'Generate Solutions\' question for [CLINICAL SITUATION]. Present the patient scenario and ask me to select appropriate nursing interventions from a list of 8-10 options. Specify that I must select exactly [NUMBER] interventions. Include both appropriate and inappropriate options."',
    },
    {
      type: 'subheading',
      content: 'Template 5: Take Action Question',
    },
    {
      type: 'paragraph',
      content: '"Create a \'Take Action\' question using the bow-tie format. Present a patient with [CONDITION]. Ask me to: 1) Select the most likely condition from a dropdown, 2) Choose [NUMBER] priority actions, 3) Identify [NUMBER] parameters to monitor. Provide rationales for correct answers."',
    },
    {
      type: 'subheading',
      content: 'Template 6: Evaluate Outcomes Question',
    },
    {
      type: 'paragraph',
      content: '"Generate an \'Evaluate Outcomes\' question where interventions have been implemented for [CONDITION]. Provide follow-up assessment data and ask me to determine if the patient is: Improving, Unchanged, or Declining. Use a matrix with multiple parameters."',
    },
    {
      type: 'heading',
      content: 'Case Study Unfolding Scenarios',
    },
    {
      type: 'paragraph',
      content: 'NGN includes unfolding case studies that progress through multiple questions. Use this template:',
    },
    {
      type: 'paragraph',
      content: '"Create a 6-part unfolding case study about a patient with [CONDITION]. Structure it as: Part 1 (Recognize Cues): Initial presentation and assessment. Part 2 (Analyze Cues): Determine relevant findings. Part 3 (Prioritize Hypotheses): Rank possible conditions. Part 4 (Generate Solutions): Identify appropriate interventions. Part 5 (Take Action): Implement priority actions. Part 6 (Evaluate Outcomes): Assess patient response. Make each part build on the previous one."',
    },
    {
      type: 'heading',
      content: 'Best Practices for AI-Generated Practice Questions',
    },
    {
      type: 'bullet',
      content: [
        'Always specify the NCJMM cognitive skill you want to practice',
        'Request rationales for both correct and incorrect answers',
        'Ask for questions at varying difficulty levels',
        'Specify patient populations (pediatric, geriatric, obstetric, etc.)',
        'Request questions covering different body systems',
        'Ask AI to explain why distractors are incorrect',
        'Verify clinical information with authoritative sources',
      ],
    },
    {
      type: 'heading',
      content: 'Sample Iteration Sequence',
    },
    {
      type: 'paragraph',
      content: 'Start simple, then increase complexity:',
    },
    {
      type: 'bullet',
      content: [
        'Session 1: "Create 5 traditional multiple-choice questions about heart failure"',
        'Session 2: "Now create 3 extended multiple response questions about heart failure complications"',
        'Session 3: "Create a bow-tie question about acute decompensated heart failure"',
        'Session 4: "Create a 6-part unfolding case study about a patient admitted with heart failure"',
      ],
    },
    {
      type: 'heading',
      content: 'Evaluation Checklist for AI-Generated Questions',
    },
    {
      type: 'paragraph',
      content: 'Before using AI-generated questions, verify:',
    },
    {
      type: 'bullet',
      content: [
        '☐ Clinical information is accurate and current',
        '☐ Question aligns with specified NCJMM cognitive skill',
        '☐ Scenario includes realistic patient data',
        '☐ Distractors are plausible but clearly incorrect',
        '☐ Rationales explain the correct answer thoroughly',
        '☐ Question tests application/analysis, not just recall',
        '☐ Language matches NCLEX style and difficulty',
      ],
    },
    {
      type: 'heading',
      content: 'Combining AI Practice with Official Resources',
    },
    {
      type: 'paragraph',
      content: 'AI-generated questions supplement, not replace, official NCLEX prep:',
    },
    {
      type: 'bullet',
      content: [
        'Use NCSBN\'s official NGN practice questions as your gold standard',
        'Use AI to generate additional practice on weak areas',
        'Compare AI questions with official questions to calibrate difficulty',
        'Use AI to create questions on topics not well-covered in your question bank',
        'Always verify AI-generated clinical content with textbooks or guidelines',
      ],
    },
    {
      type: 'heading',
      content: 'References',
    },
    {
      type: 'citation',
      content: 'National Council of State Boards of Nursing. (2024). Next Generation NCLEX. https://www.ncsbn.org/next-generation-nclex.htm',
    },
    {
      type: 'citation',
      content: 'Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. Leader to Leader, Spring 2024. National Council of State Boards of Nursing. https://www.ncsbn.org/',
    },
  ],
};
