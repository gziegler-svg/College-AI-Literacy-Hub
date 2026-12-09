#!/usr/bin/env python3
"""
Generate 5 professional PDF guides for nursing students using ReportLab
with The Clinical Mindset Brand design system.

Design System:
- Primary: Navy Blue (#000080) for main headers
- Accent: Teal/Cyan (#008080) for subheaders and emphasis
- Backgrounds: Light Grey (#F0F0F0) for code/prompt boxes
- Headers: Clean Sans-Serif (Helvetica) - Bold
- Body: Readable Serif (Times) or Sans-Serif
- Prompts: Monospace/Courier in Grey Boxes
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, KeepTogether, ListFlowable, ListItem
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.pdfgen import canvas

# Clinical Mindset Brand Colors
NAVY_BLUE = colors.HexColor("#000080")
TEAL_CYAN = colors.HexColor("#008080")
LIGHT_GREY = colors.HexColor("#F0F0F0")
DARK_GREY = colors.HexColor("#666666")
BLACK = colors.black
WHITE = colors.white

def create_styles():
    """Create custom paragraph styles for The Clinical Mindset Brand."""
    styles = getSampleStyleSheet()
    
    # Main Title Style
    if 'MainTitle' not in styles:
        styles.add(ParagraphStyle(
        name='MainTitle',
        parent=styles['Title'],
        fontName='Helvetica-Bold',
        fontSize=24,
        textColor=NAVY_BLUE,
        spaceAfter=12,
        alignment=TA_CENTER
    ))
    
    # Subtitle Style
    if 'Subtitle' not in styles:
        styles.add(ParagraphStyle(
        name='Subtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=14,
        textColor=TEAL_CYAN,
        spaceAfter=20,
        alignment=TA_CENTER
    ))
    
    # Section Header Style (Navy Blue)
    if 'SectionHeader' not in styles:
        styles.add(ParagraphStyle(
        name='SectionHeader',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=16,
        textColor=NAVY_BLUE,
        spaceBefore=16,
        spaceAfter=10
    ))
    
    # Subsection Header Style (Teal)
    if 'SubsectionHeader' not in styles:
        styles.add(ParagraphStyle(
        name='SubsectionHeader',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        textColor=TEAL_CYAN,
        spaceBefore=12,
        spaceAfter=8
    ))
    
    # Body Text Style
    if 'BodyText' not in styles:
        styles.add(ParagraphStyle(
        name='BodyText',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=11,
        leading=14,
        alignment=TA_JUSTIFY,
        spaceAfter=8
    ))
    
    # Prompt Box Style (Monospace in Grey Box)
    if 'PromptBox' not in styles:
        styles.add(ParagraphStyle(
        name='PromptBox',
        parent=styles['Code'],
        fontName='Courier',
        fontSize=10,
        leading=13,
        leftIndent=20,
        rightIndent=20,
        spaceBefore=8,
        spaceAfter=8,
        backColor=LIGHT_GREY,
        borderColor=DARK_GREY,
        borderWidth=1,
        borderPadding=10
    ))
    
    # Bullet List Style
    if 'BulletText' not in styles:
        styles.add(ParagraphStyle(
        name='BulletText',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=11,
        leading=14,
        leftIndent=20,
        spaceAfter=6
    ))
    
    # Reference Style
    if 'Reference' not in styles:
        styles.add(ParagraphStyle(
        name='Reference',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=9,
        leading=11,
        leftIndent=20,
        firstLineIndent=-20,
        spaceAfter=4
    ))
    
    # Footer Style
    if 'Footer' not in styles:
        styles.add(ParagraphStyle(
        name='Footer',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        textColor=DARK_GREY,
        alignment=TA_CENTER
    ))
    
    # Warning Box Style
    if 'WarningBox' not in styles:
        styles.add(ParagraphStyle(
        name='WarningBox',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        leftIndent=15,
        rightIndent=15,
        spaceBefore=10,
        spaceAfter=10,
        backColor=colors.HexColor("#FFF3CD"),
        borderColor=colors.HexColor("#FF6B6B"),
        borderWidth=2,
        borderPadding=12
    ))
    
    # Numbered Principle Style
    if 'NumberedPrinciple' not in styles:
        styles.add(ParagraphStyle(
        name='NumberedPrinciple',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        textColor=NAVY_BLUE,
        spaceBefore=14,
        spaceAfter=8
    ))
    
    return styles


def add_page_number(canvas, doc):
    """Add page numbers to footer."""
    page_num = canvas.getPageNumber()
    text = f"AI Study Guide for Nursing Students Page {page_num} of {doc.page}"
    canvas.setFont('Helvetica', 9)
    canvas.setFillColor(DARK_GREY)
    canvas.drawCentredString(4.25*inch, 0.5*inch, text)


class NumberedCanvas(canvas.Canvas):
    """Custom canvas for page numbering."""
    def __init__(self, *args, **kwargs):
        canvas.Canvas.__init__(self, *args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        page = len(self._saved_page_states)
        self.setFont("Helvetica", 9)
        self.setFillColor(DARK_GREY)
        self.drawCentredString(4.25*inch, 0.5*inch, 
                              f"AI Study Guide for Nursing Students Page {page} of {page_count}")


def generate_prompt_templates_pdf(output_path):
    """Generate Prompt Templates by Study Type PDF with recipe card style."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title and Subtitle
    story.append(Paragraph("Prompt Templates by Study Type", styles['MainTitle']))
    story.append(Paragraph("Structured Prompts for Every Stage of Learning", styles['Subtitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """This collection of prompt templates helps you interact effectively with AI tools at different stages of your learning journey. Templates are organized by study type and include customization guidance."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Foundation Building: Memorization
    story.append(Paragraph("Foundation Building: Memorization", styles['SectionHeader']))
    
    # Template 1
    story.append(Paragraph("Template 1: Flashcard Generation", styles['SubsectionHeader']))
    prompt1 = '''"I'm studying [TOPIC] for my [COURSE] exam. Create 20 flashcards covering [SPECIFIC CONTENT]. Format each as: Front: [question/term], Back: [answer/definition]. Focus on the most clinically relevant information."'''
    story.append(Paragraph(prompt1, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 2
    story.append(Paragraph("Template 2: Memory Aids", styles['SubsectionHeader']))
    prompt2 = '''"Help me create mnemonics for remembering [LIST OF ITEMS]. Make them nursing-specific and easy to recall. Explain each mnemonic so I understand the connections."'''
    story.append(Paragraph(prompt2, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 3
    story.append(Paragraph("Template 3: Comparison Tables", styles['SubsectionHeader']))
    prompt3 = '''"Create a comparison table for [SIMILAR CONDITIONS/MEDICATIONS]. Include columns for: definition, causes, key symptoms, diagnostic findings, and first-line treatments. Highlight the main differences."'''
    story.append(Paragraph(prompt3, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Foundation Building: Deep Learning
    story.append(Paragraph("Foundation Building: Deep Learning", styles['SectionHeader']))
    
    # Template 4
    story.append(Paragraph("Template 4: Mechanism Explanation", styles['SubsectionHeader']))
    prompt4 = '''"I understand that [CONDITION] causes [SYMPTOM], but I don't understand why. Explain the pathophysiological mechanism step-by-step, starting from [INITIAL CAUSE] and ending with [FINAL EFFECT]. Use analogies if helpful."'''
    story.append(Paragraph(prompt4, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 5
    story.append(Paragraph("Template 5: Concept Connections", styles['SubsectionHeader']))
    prompt5 = '''"Explain how [CONCEPT A] relates to [CONCEPT B] in the context of [BODY SYSTEM/CONDITION]. Help me see the bigger picture and understand why these concepts are taught together."'''
    story.append(Paragraph(prompt5, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 6
    story.append(Paragraph("Template 6: Rationale Deep Dive", styles['SubsectionHeader']))
    prompt6 = '''"Why do we use [INTERVENTION] for patients with [CONDITION]? Explain the scientific rationale, expected outcomes, and potential complications if this intervention is not performed."'''
    story.append(Paragraph(prompt6, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Training Your Brain: Application
    story.append(Paragraph("Training Your Brain: Application", styles['SectionHeader']))
    
    # Template 7
    story.append(Paragraph("Template 7: Case Scenario Practice", styles['SubsectionHeader']))
    prompt7 = '''"Create a realistic patient scenario involving [CONDITION/SITUATION]. Include patient history, current symptoms, vital signs, and lab values. Then ask me to: 1) Identify priority assessments, 2) Develop a care plan, 3) Determine appropriate interventions. Provide feedback on my responses."'''
    story.append(Paragraph(prompt7, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 8
    story.append(Paragraph("Template 8: Intervention Planning", styles['SubsectionHeader']))
    prompt8 = '''"A patient presents with [SYMPTOMS]. What nursing interventions should I consider? For each intervention, explain: the rationale, expected outcome, and how to evaluate effectiveness. Prioritize using the ABCs framework."'''
    story.append(Paragraph(prompt8, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 9
    story.append(Paragraph("Template 9: SBAR Practice", styles['SubsectionHeader']))
    prompt9 = '''"Generate a patient scenario where I need to call the physician. Provide the patient information, then have me practice writing an SBAR communication. Give me feedback on completeness and clarity."'''
    story.append(Paragraph(prompt9, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Training Your Brain: Critical Thinking
    story.append(Paragraph("Training Your Brain: Critical Thinking", styles['SectionHeader']))
    
    # Template 10
    story.append(Paragraph("Template 10: Priority Setting", styles['SubsectionHeader']))
    prompt10 = '''"I have four patients: [BRIEF DESCRIPTION OF EACH]. Help me prioritize who to see first and explain your reasoning using frameworks like ABCs, Maslow's hierarchy, or acute vs. chronic needs. Then critique my prioritization."'''
    story.append(Paragraph(prompt10, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 11
    story.append(Paragraph("Template 11: Clinical Judgment", styles['SubsectionHeader']))
    prompt11 = '''"Create an NGN-style clinical judgment scenario using the NCSBN model. Include: 1) Recognize Cues (patient data), 2) Analyze Cues (what's relevant?), 3) Prioritize Hypotheses (what's happening?), 4) Generate Solutions (what should I do?), 5) Take Action, 6) Evaluate Outcomes. Walk me through each step."'''
    story.append(Paragraph(prompt11, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 12
    story.append(Paragraph("Template 12: Differential Diagnosis", styles['SubsectionHeader']))
    prompt12 = '''"A patient presents with [SYMPTOMS]. What are three possible conditions this could indicate? For each, explain: distinguishing features, additional assessments needed, and how I would differentiate between them as a nurse."'''
    story.append(Paragraph(prompt12, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Customization Tips
    story.append(Paragraph("Customization Tips", styles['SectionHeader']))
    tips = [
        "Replace [BRACKETS] with your specific content",
        "Add your knowledge level (e.g., \"I'm a first-semester student\" vs. \"I'm preparing for NCLEX\")",
        "Specify your learning style (visual, verbal, kinesthetic)",
        "Request specific formats (tables, flowcharts, bullet points)",
        "Ask for examples relevant to your clinical rotation",
        "Follow up with \"Can you make this simpler?\" or \"Can you go deeper?\" as needed"
    ]
    for tip in tips:
        story.append(Paragraph(f"• {tip}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Iteration Examples
    story.append(Paragraph("Iteration Examples", styles['SectionHeader']))
    
    story.append(Paragraph("<b>Start broad, then narrow:</b>", styles['BodyText']))
    iter1 = [
        "First: \"Explain heart failure\"",
        "Then: \"Focus on left-sided vs. right-sided symptoms\"",
        "Finally: \"Create a case scenario where I have to differentiate between them\""
    ]
    for item in iter1:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.1*inch))
    
    story.append(Paragraph("<b>Build on previous responses:</b>", styles['BodyText']))
    iter2 = [
        "First: \"What are the signs of hyperglycemia?\"",
        "Then: \"Why does polyuria occur in hyperglycemia?\"",
        "Finally: \"What nursing interventions address polyuria in diabetic patients?\""
    ]
    for item in iter2:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


def generate_ai_ethics_pdf(output_path):
    """Generate AI Ethics in Nursing Practice PDF with quadrant layout."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title
    story.append(Paragraph("AI Ethics in Nursing Practice", styles['MainTitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """As future nurses, you will encounter artificial intelligence throughout your career—from clinical decision support systems to AI-powered diagnostics. Understanding the ethical implications of AI is essential for safe, compassionate, patient-centered care. This guide outlines key ethical principles for AI use in nursing, grounded in the ANA Code of Ethics and professional standards."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Core Ethical Principles Header
    story.append(Paragraph("Core Ethical Principles", styles['SectionHeader']))
    story.append(Spacer(1, 0.1*inch))
    
    # Principle 1: AI as Adjunct, Not Replacement
    story.append(Paragraph("1. AI as Adjunct, Not Replacement", styles['NumberedPrinciple']))
    p1_text = """The American Nurses Association is clear: AI does not replace nursing skills, judgment, or decision-making. Systems and technologies that assist in clinical practice are adjunct to, not replacements for, the nurse's knowledge and skill (American Nurses Association, 2022). Nurses remain accountable for all decisions made and actions taken, even when using AI systems."""
    story.append(Paragraph(p1_text, styles['BodyText']))
    p1_app = """In your studies, this means AI should support your learning, not do your thinking for you. In clinical practice, it means you must critically evaluate all AI recommendations and maintain professional judgment."""
    story.append(Paragraph(p1_app, styles['BodyText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 2: Patient-Centered Care Above All
    story.append(Paragraph("2. Patient-Centered Care Above All", styles['NumberedPrinciple']))
    p2_text = """AI integration must not compromise the nature of human interactions central to nursing. While AI might replace mechanical tasks like medication dispensing, it should never diminish the frequency of physical touch and nurturing behaviors that patients perceive as caring (American Nurses Association, 2022)."""
    story.append(Paragraph(p2_text, styles['BodyText']))
    p2_app = """Consider how technology shapes the nurse-patient relationship. Ensure efficiency gains are directed at activities that support or enhance caring for patients' physical, emotional, and cognitive needs."""
    story.append(Paragraph(p2_app, styles['BodyText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 3: Justice, Fairness, and Equity
    story.append(Paragraph("3. Justice, Fairness, and Equity", styles['NumberedPrinciple']))
    p3_text = """AI systems can perpetuate and amplify existing biases. Population-level data mined from domains with significant systemic racism and bias will carry this same bias into implementation, contrary to ethical nursing practice (American Nurses Association, 2022)."""
    story.append(Paragraph(p3_text, styles['BodyText']))
    equity_list = [
        "Recognize and call out disparities in AI programming and outputs",
        "Consider how AI recommendations might affect vulnerable populations differently",
        "Advocate for fair access to AI technologies",
        "Question AI outputs that seem to favor certain demographics",
        "Promote diversity, equity, and inclusion in emerging technology"
    ]
    for item in equity_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 4: Privacy and Confidentiality
    story.append(Paragraph("4. Privacy and Confidentiality", styles['NumberedPrinciple']))
    p4_text = """Nurses must maintain vigilance regarding any use of AI that could breach obligations to protect patients' rights to privacy and confidentiality (American Nurses Association, 2022). This includes:"""
    story.append(Paragraph(p4_text, styles['BodyText']))
    privacy_list = [
        "Never entering patient information into public AI systems",
        "Understanding data collection and usage policies",
        "Protecting personal health information in all AI interactions",
        "Being aware of how AI systems store and share data",
        "Educating patients about AI use in their care"
    ]
    for item in privacy_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Methodological Considerations
    story.append(Paragraph("Methodological Considerations", styles['SectionHeader']))
    method_text = """Ethical concerns about AI exist throughout its development, design, testing, and integration. The methodology used has critical importance in ethical application (American Nurses Association, 2022):"""
    story.append(Paragraph(method_text, styles['BodyText']))
    method_list = [
        "<b>Development and Design:</b> AI performance is only as good as the data used to develop it",
        "<b>Reliability:</b> Pattern recognition does not necessarily mean it is meaningful; reproducibility and external validity must be significant",
        "<b>Integration:</b> Responsibility for appropriate use requires traceability to ensure ongoing evaluation"
    ]
    for item in method_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Academic Integrity (Warning Box)
    story.append(Paragraph("Academic Integrity in AI Use", styles['SectionHeader']))
    warning_text = """<b>The work you turn in must be authentically yours.</b> Copying AI-produced content verbatim and representing it as your own is cheating (Elon University & Association of American Colleges and Universities, 2025). Ethical AI use in nursing education means:"""
    story.append(Paragraph(warning_text, styles['WarningBox']))
    integrity_list = [
        "Always remaining the primary author of your work",
        "Using AI to augment learning, not replace thinking",
        "Being honest and transparent about AI contributions",
        "Following institutional policies on AI use",
        "Citing AI use appropriately in assignments"
    ]
    for item in integrity_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Broader Societal Issues
    story.append(Paragraph("Broader Societal Issues", styles['SectionHeader']))
    societal_intro = """As nursing professionals, consider these wider ethical implications (Elon University & Association of American Colleges and Universities, 2025):"""
    story.append(Paragraph(societal_intro, styles['BodyText']))
    societal_list = [
        "Job loss and economic shifts from AI automation",
        "Over-reliance on AI diminishing human capabilities",
        "Digital divides creating unequal access to AI benefits",
        "Risks to civil and political rights through surveillance",
        "Global AI power imbalances between nations",
        "Environmental impact of AI energy demands",
        "Loss of human control over AI systems"
    ]
    for item in societal_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Your Responsibilities
    story.append(Paragraph("Your Responsibilities as a Future Nurse", styles['SectionHeader']))
    resp_list = [
        "Be informed about AI so you can educate patients and families",
        "Contribute to policy development for ethical AI use",
        "Advocate for AI governance frameworks",
        "Engage in research on AI benefits and risks",
        "Put forth measures ensuring accountability for safe AI use",
        "Exercise caution and ask questions about AI recommendations"
    ]
    for item in resp_list:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    conclusion = """Integration of AI in practice must not alter the goals of patient care. Compassion, trust, and caring are foundational principles in the nurse-patient relationship. AI must be adopted within these nursing and ethical care elements so that nursing practice remains relevant in the changing landscape (American Nurses Association, 2022)."""
    story.append(Paragraph(conclusion, styles['BodyText']))
    story.append(Spacer(1, 0.3*inch))
    
    # References
    story.append(Paragraph("References", styles['SectionHeader']))
    refs = [
        "American Nurses Association. (2022). <i>The ethical use of artificial intelligence in nursing practice</i>. https://www.nursingworld.org/",
        "Elon University & Association of American Colleges and Universities. (2025). <i>AI-U student guide to artificial intelligence 2025</i>. https://www.studentguidetoAI.org"
    ]
    for ref in refs:
        story.append(Paragraph(ref, styles['Reference']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


# Continue with remaining PDF generation functions...
# Due to length, I'll create the script in parts

if __name__ == "__main__":
    print("Generating Professional PDF Guides...")
    print("=" * 60)
    
    # Generate all 5 PDFs
    generate_prompt_templates_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/prompt-templates.pdf")
    generate_ai_ethics_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/ai-ethics.pdf")
    
    print("=" * 60)
    print("PDF Generation Complete!")


def generate_study_progression_pdf(output_path):
    """Generate Study Progression Checklist PDF with visual roadmap style."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title
    story.append(Paragraph("Study Progression Checklist for Nursing Students", styles['MainTitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """This checklist guides you through a structured progression from foundational knowledge to advanced clinical reasoning. Use it to assess your readiness to move from memorization and understanding to application and critical thinking."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Foundation Building Phase Header
    story.append(Paragraph("Foundation Building Phase", styles['SectionHeader']))
    story.append(Spacer(1, 0.1*inch))
    
    # Memorization Stage
    story.append(Paragraph("Memorization Stage", styles['SubsectionHeader']))
    story.append(Paragraph("<i>Check off each item as you complete it:</i>", styles['BodyText']))
    story.append(Spacer(1, 0.05*inch))
    
    mem_items = [
        "I can define key terms and concepts in my own words",
        "I have created flashcards or used spaced repetition for essential facts",
        "I can recall normal lab values without reference materials",
        "I have memorized medication classifications and key examples",
        "I can list signs and symptoms of major conditions",
        "I understand basic anatomical structures and physiological processes"
    ]
    for item in mem_items:
        story.append(Paragraph(f"☐ {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Deep Learning Stage
    story.append(Paragraph("Deep Learning Stage", styles['SubsectionHeader']))
    deep_items = [
        "I can explain the pathophysiology behind disease processes",
        "I understand why certain symptoms occur, not just what they are",
        "I can connect concepts across body systems",
        "I have used AI to explore \"why\" and \"how\" questions",
        "I can teach the concept to someone else",
        "I understand the rationale behind nursing interventions"
    ]
    for item in deep_items:
        story.append(Paragraph(f"☐ {item}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Training Your Brain Phase Header
    story.append(Paragraph("Training Your Brain Phase", styles['SectionHeader']))
    transition = """Move to this phase only after completing Foundation Building. The NCSBN emphasizes that nurses must develop critical thinking and clinical judgment skills, not just memorize information (Riley, 2024)."""
    story.append(Paragraph(transition, styles['BodyText']))
    story.append(Spacer(1, 0.1*inch))
    
    # Application Stage
    story.append(Paragraph("Application Stage", styles['SubsectionHeader']))
    app_items = [
        "I can apply knowledge to patient scenarios",
        "I have practiced writing care plans using real or simulated cases",
        "I can identify appropriate nursing interventions for specific situations",
        "I have used AI to generate practice scenarios",
        "I can explain my clinical reasoning process",
        "I understand how to prioritize multiple patient needs"
    ]
    for item in app_items:
        story.append(Paragraph(f"☐ {item}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Critical Thinking Stage
    story.append(Paragraph("Critical Thinking Stage", styles['SubsectionHeader']))
    crit_items = [
        "I can analyze complex clinical situations with multiple variables",
        "I recognize when additional assessment data is needed",
        "I can differentiate between similar conditions based on subtle cues",
        "I have practiced Next Generation NCLEX (NGN) style questions",
        "I can justify my clinical decisions using evidence",
        "I understand the Scope of Practice Decision-Making Framework"
    ]
    for item in crit_items:
        story.append(Paragraph(f"☐ {item}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Readiness Indicators
    story.append(Paragraph("Readiness Indicators", styles['SectionHeader']))
    
    story.append(Paragraph("<b>You are ready to progress from Foundation Building to Training when:</b>", styles['BodyText']))
    ready1_items = [
        "You can explain concepts without looking at notes",
        "You understand the \"why\" behind facts, not just the facts themselves",
        "You feel confident with basic terminology and definitions",
        "You can make connections between related concepts",
        "You are asking deeper questions about application"
    ]
    for item in ready1_items:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    story.append(Paragraph("<b>You are ready for exam success when:</b>", styles['BodyText']))
    ready2_items = [
        "You can work through case scenarios independently",
        "You recognize patterns in clinical presentations",
        "You can prioritize interventions using frameworks like ABCs or Maslow",
        "You understand when to escalate concerns to providers",
        "You can think critically about complex, ambiguous situations"
    ]
    for item in ready2_items:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Using AI at Each Stage
    story.append(Paragraph("Using AI at Each Stage", styles['SectionHeader']))
    ai_stages = [
        "<b>Memorization:</b> Use Quizlet or AI-generated flashcards for spaced repetition",
        "<b>Deep Learning:</b> Ask AI \"why\" and \"how\" questions; request explanations of mechanisms",
        "<b>Application:</b> Request case scenarios and practice care planning",
        "<b>Critical Thinking:</b> Work through NGN-style questions and clinical judgment exercises"
    ]
    for stage in ai_stages:
        story.append(Paragraph(f"• {stage}", styles['BulletText']))
    story.append(Spacer(1, 0.3*inch))
    
    # References
    story.append(Paragraph("References", styles['SectionHeader']))
    refs = [
        "National Council of State Boards of Nursing. (2016). <i>Scope of practice decision-making framework</i>. https://www.ncsbn.org/",
        "Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. <i>Leader to Leader, Spring 2024</i>. National Council of State Boards of Nursing. https://www.ncsbn.org/"
    ]
    for ref in refs:
        story.append(Paragraph(ref, styles['Reference']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


def generate_nclex_generator_pdf(output_path):
    """Generate NCLEX-Style Practice Question Generator Guide PDF with dashboard/manual style."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title
    story.append(Paragraph("NCLEX-Style Practice Question Generator Guide", styles['MainTitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """The Next Generation NCLEX (NGN) emphasizes clinical judgment and decision-making, not just recall. This guide teaches you how to use AI to generate high-quality practice questions aligned with NCSBN standards, helping you develop the critical thinking skills essential for exam success and safe practice."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.2*inch))
    
    # NCSBN Clinical Judgment Model
    story.append(Paragraph("Understanding the NCSBN Clinical Judgment Model", styles['SectionHeader']))
    ncjmm_intro = """The NCSBN Clinical Judgment Measurement Model (NCJMM) forms the foundation of NGN questions. It includes six cognitive skills (Riley, 2024):"""
    story.append(Paragraph(ncjmm_intro, styles['BodyText']))
    
    ncjmm_skills = [
        "<b>Recognize Cues:</b> Identify relevant and important patient data",
        "<b>Analyze Cues:</b> Organize and link recognized cues to the patient's condition",
        "<b>Prioritize Hypotheses:</b> Evaluate and rank hypotheses according to priority",
        "<b>Generate Solutions:</b> Identify expected outcomes and use hypotheses to define a set of interventions",
        "<b>Take Action:</b> Implement the solution(s) that address the highest priorities",
        "<b>Evaluate Outcomes:</b> Compare observed outcomes with expected outcomes"
    ]
    for skill in ncjmm_skills:
        story.append(Paragraph(f"• {skill}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # NGN Question Types Table
    story.append(Paragraph("NGN Question Types", styles['SectionHeader']))
    
    # Create table data
    table_data = [
        [Paragraph("<b>Type</b>", styles['BodyText']), 
         Paragraph("<b>Description</b>", styles['BodyText'])],
        [Paragraph("Extended Multiple Response", styles['BodyText']), 
         Paragraph("Select all that apply with specific number required", styles['BodyText'])],
        [Paragraph("Extended Drag and Drop", styles['BodyText']), 
         Paragraph("Organize items in order of priority", styles['BodyText'])],
        [Paragraph("Cloze (Drop-Down)", styles['BodyText']), 
         Paragraph("Select correct options from dropdown menus within text", styles['BodyText'])],
        [Paragraph("Enhanced Hot Spot", styles['BodyText']), 
         Paragraph("Select areas on images or charts", styles['BodyText'])],
        [Paragraph("Matrix/Grid", styles['BodyText']), 
         Paragraph("Make multiple selections across rows and columns", styles['BodyText'])],
        [Paragraph("Bow-Tie", styles['BodyText']), 
         Paragraph("Identify condition, actions, and parameters to monitor", styles['BodyText'])]
    ]
    
    # Create table
    table = Table(table_data, colWidths=[2.2*inch, 4.3*inch])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), TEAL_CYAN),
        ('TEXTCOLOR', (0, 0), (-1, 0), WHITE),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 11),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
        ('TOPPADDING', (0, 0), (-1, 0), 10),
        ('GRID', (0, 0), (-1, -1), 1, DARK_GREY),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [WHITE, LIGHT_GREY])
    ]))
    story.append(table)
    story.append(Spacer(1, 0.25*inch))
    
    # Prompt Templates
    story.append(Paragraph("Prompt Templates for NGN Practice Questions", styles['SectionHeader']))
    
    # Template 1
    story.append(Paragraph("Template 1: Recognize Cues Question", styles['SubsectionHeader']))
    t1 = '''"Create an NGN-style 'Recognize Cues' question about [CONDITION]. Provide a patient scenario with history, current presentation, vital signs, and lab values. Include both relevant and irrelevant data. Ask me to select the [NUMBER] findings that require immediate follow-up. Format as an extended multiple response question."'''
    story.append(Paragraph(t1, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 2
    story.append(Paragraph("Template 2: Analyze Cues Question", styles['SubsectionHeader']))
    t2 = '''"Generate an 'Analyze Cues' question for a patient with [CONDITION]. Present assessment data and ask me to determine which findings are: 1) Consistent with the condition, 2) Unrelated to the condition, 3) Contraindicated findings. Use a matrix format."'''
    story.append(Paragraph(t2, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 3
    story.append(Paragraph("Template 3: Prioritize Hypotheses Question", styles['SubsectionHeader']))
    t3 = '''"Create a 'Prioritize Hypotheses' question where a patient presents with [SYMPTOMS]. Provide 5-6 possible conditions and ask me to rank them from most to least likely based on the clinical data. Use drag-and-drop format. Explain the rationale for the correct prioritization."'''
    story.append(Paragraph(t3, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 4
    story.append(Paragraph("Template 4: Generate Solutions Question", styles['SubsectionHeader']))
    t4 = '''"Develop a 'Generate Solutions' question for [CLINICAL SITUATION]. Present the patient scenario and ask me to select appropriate nursing interventions from a list of 8-10 options. Specify that I must select exactly [NUMBER] interventions. Include both appropriate and inappropriate options."'''
    story.append(Paragraph(t4, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 5
    story.append(Paragraph("Template 5: Take Action Question", styles['SubsectionHeader']))
    t5 = '''"Create a 'Take Action' question using the bow-tie format. Present a patient with [CONDITION]. Ask me to: 1) Select the most likely condition from a dropdown, 2) Choose [NUMBER] priority actions, 3) Identify [NUMBER] parameters to monitor. Provide rationales for correct answers."'''
    story.append(Paragraph(t5, styles['PromptBox']))
    story.append(Spacer(1, 0.1*inch))
    
    # Template 6
    story.append(Paragraph("Template 6: Evaluate Outcomes Question", styles['SubsectionHeader']))
    t6 = '''"Generate an 'Evaluate Outcomes' question where interventions have been implemented for [CONDITION]. Provide follow-up assessment data and ask me to determine if the patient is: Improving, Unchanged, or Declining. Use a matrix with multiple parameters."'''
    story.append(Paragraph(t6, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Case Study Unfolding Scenarios
    story.append(Paragraph("Case Study Unfolding Scenarios", styles['SectionHeader']))
    unfold_intro = """NGN includes unfolding case studies that progress through multiple questions. Use this template:"""
    story.append(Paragraph(unfold_intro, styles['BodyText']))
    unfold_template = '''"Create a 6-part unfolding case study about a patient with [CONDITION]. Structure it as: Part 1 (Recognize Cues): Initial presentation and assessment. Part 2 (Analyze Cues): Determine relevant findings. Part 3 (Prioritize Hypotheses): Rank possible conditions. Part 4 (Generate Solutions): Identify appropriate interventions. Part 5 (Take Action): Implement priority actions. Part 6 (Evaluate Outcomes): Assess patient response. Make each part build on the previous one."'''
    story.append(Paragraph(unfold_template, styles['PromptBox']))
    story.append(Spacer(1, 0.2*inch))
    
    # Best Practices
    story.append(Paragraph("Best Practices for AI-Generated Practice Questions", styles['SectionHeader']))
    best_practices = [
        "Always specify the NCJMM cognitive skill you want to practice",
        "Request rationales for both correct and incorrect answers",
        "Ask for questions at varying difficulty levels",
        "Specify patient populations (pediatric, geriatric, obstetric, etc.)",
        "Request questions covering different body systems",
        "Ask AI to explain why distractors are incorrect",
        "Verify clinical information with authoritative sources"
    ]
    for practice in best_practices:
        story.append(Paragraph(f"• {practice}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Sample Iteration Sequence
    story.append(Paragraph("Sample Iteration Sequence", styles['SectionHeader']))
    story.append(Paragraph("<i>Start simple, then increase complexity:</i>", styles['BodyText']))
    iterations = [
        "<b>Session 1:</b> \"Create 5 traditional multiple-choice questions about heart failure\"",
        "<b>Session 2:</b> \"Now create 3 extended multiple response questions about heart failure complications\"",
        "<b>Session 3:</b> \"Create a bow-tie question about acute decompensated heart failure\"",
        "<b>Session 4:</b> \"Create a 6-part unfolding case study about a patient admitted with heart failure\""
    ]
    for iteration in iterations:
        story.append(Paragraph(f"• {iteration}", styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Evaluation Checklist
    story.append(Paragraph("Evaluation Checklist for AI-Generated Questions", styles['SectionHeader']))
    story.append(Paragraph("<i>Before using AI-generated questions, verify:</i>", styles['BodyText']))
    checklist = [
        "☐ Clinical information is accurate and current",
        "☐ Question aligns with specified NCJMM cognitive skill",
        "☐ Scenario includes realistic patient data",
        "☐ Distractors are plausible but clearly incorrect",
        "☐ Rationales explain the correct answer thoroughly",
        "☐ Question tests application/analysis, not just recall",
        "☐ Language matches NCLEX style and difficulty"
    ]
    for item in checklist:
        story.append(Paragraph(item, styles['BulletText']))
    story.append(Spacer(1, 0.2*inch))
    
    # Combining AI with Official Resources
    story.append(Paragraph("Combining AI Practice with Official Resources", styles['SectionHeader']))
    combining = [
        "Use NCSBN's official NGN practice questions as your gold standard",
        "Use AI to generate additional practice on weak areas",
        "Compare AI questions with official questions to calibrate difficulty",
        "Use AI to create questions on topics not well-covered in your question bank",
        "Always verify AI-generated clinical content with textbooks or guidelines"
    ]
    for item in combining:
        story.append(Paragraph(f"• {item}", styles['BulletText']))
    story.append(Spacer(1, 0.3*inch))
    
    # References
    story.append(Paragraph("References", styles['SectionHeader']))
    refs = [
        "National Council of State Boards of Nursing. (2024). <i>Next Generation NCLEX</i>. https://www.ncsbn.org/next-generation-nclex.htm",
        "Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. <i>Leader to Leader, Spring 2024</i>. National Council of State Boards of Nursing. https://www.ncsbn.org/"
    ]
    for ref in refs:
        story.append(Paragraph(ref, styles['Reference']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


def generate_guiding_conversations_pdf(output_path):
    """Generate Guiding AI Conversations PDF with clean guide layout."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title and Subtitle
    story.append(Paragraph("Guiding AI Conversations", styles['MainTitle']))
    story.append(Paragraph("6 Core Principles", styles['Subtitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """Artificial intelligence tools like BoodleBox, Gemini, ChatGPT, and Claude can be powerful study partners for nursing students when used thoughtfully. However, the quality of AI assistance depends entirely on how you guide the conversation. This guide teaches you six core principles for effective AI interaction, grounded in professional nursing standards and educational best practices."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Principle 1
    story.append(Paragraph("1. Provide Rich Context", styles['NumberedPrinciple']))
    p1_text = """AI models lack real-world experience and cannot understand your specific situation without context. Always begin conversations by explaining your learning stage, goals, and constraints."""
    story.append(Paragraph(p1_text, styles['BodyText']))
    
    p1_example = """<i>For example, rather than asking "Explain heart failure," provide context: "I'm a senior nursing student preparing for my medical-surgical exam. I understand the basic pathophysiology of heart failure but struggle with differentiating left-sided from right-sided symptoms in clinical scenarios."</i>"""
    story.append(Paragraph(p1_example, styles['BulletText']))
    
    p1_conclusion = """Context helps AI tailor responses to your knowledge level and learning objectives. The American Nurses Association emphasizes that technology should support patient-centered care, and similarly, AI should support learner-centered education (American Nurses Association, 2022)."""
    story.append(Paragraph(p1_conclusion, styles['BodyText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 2
    story.append(Paragraph("2. Iterate and Refine", styles['NumberedPrinciple']))
    p2_text = """Effective AI conversations are rarely one-and-done exchanges. Think of AI as a study partner who needs clarification and feedback. If the first response is too complex, ask for simplification. If it's too basic, request deeper analysis. If it misses key nursing considerations, redirect the conversation."""
    story.append(Paragraph(p2_text, styles['BodyText']))
    
    p2_example = """<i>Example iteration: Start with "Explain diabetic ketoacidosis," then follow up with "Now focus specifically on nursing interventions during the first hour of treatment," and finally "What are the priority assessments according to the ABCs framework?" Each iteration builds on the previous response, creating a customized learning experience.</i>"""
    story.append(Paragraph(p2_example, styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 3
    story.append(Paragraph("3. Specify Output Format", styles['NumberedPrinciple']))
    p3_text = """AI can present information in numerous formats. Be explicit about how you want information structured. Request comparison tables for similar conditions, flowcharts for decision-making processes, or case scenarios for application practice."""
    story.append(Paragraph(p3_text, styles['BodyText']))
    
    p3_examples = [
        "<i>For memorization:</i> \"Create a table comparing the five types of shock with causes, symptoms, and first-line treatments\"",
        "<i>For application:</i> \"Write a case scenario involving a postoperative patient with complications, then ask me questions about priority interventions\"",
        "<i>For critical thinking:</i> \"Present a clinical judgment scenario using the NCSBN Clinical Judgment Model with cues, hypotheses, and actions\""
    ]
    for example in p3_examples:
        story.append(Paragraph(f"• {example}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 4
    story.append(Paragraph("4. Request Evidence and Sources", styles['NumberedPrinciple']))
    p4_text = """AI can generate confident-sounding but incorrect information, a phenomenon called "hallucination." Always ask AI to cite sources, explain reasoning, or reference clinical guidelines. While AI-generated citations should be verified, this practice encourages more grounded responses and helps you develop critical evaluation skills."""
    story.append(Paragraph(p4_text, styles['BodyText']))
    
    p4_conclusion = """The AAC&U Student Guide to AI emphasizes that students must verify all AI output and challenge responses by requiring justification with sources and data (Elon University & Association of American Colleges and Universities, 2025). This is especially critical in nursing, where patient safety depends on accurate information."""
    story.append(Paragraph(p4_conclusion, styles['BodyText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 5
    story.append(Paragraph("5. Maintain Your Role as Primary Thinker", styles['NumberedPrinciple']))
    p5_text = """AI should augment your thinking, not replace it. The NCSBN emphasizes that AI does not replace nursing judgment, critical thinking, or decision-making skills (Riley, 2024). Use AI to explore ideas, test your understanding, and generate practice scenarios—but always engage your own critical thinking."""
    story.append(Paragraph(p5_text, styles['BodyText']))
    
    p5_guidance = """Avoid asking AI to write complete care plans or answer exam questions for you. Instead, write your own first, then ask AI to critique your work or identify gaps. This approach develops your clinical reasoning while leveraging AI as a feedback tool."""
    story.append(Paragraph(p5_guidance, styles['BodyText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Principle 6
    story.append(Paragraph("6. Recognize AI Limitations", styles['NumberedPrinciple']))
    p6_text = """AI models have significant limitations in healthcare contexts. They lack clinical experience, cannot assess patients, may perpetuate biases present in training data, and cannot replace human judgment. The ANA Code of Ethics clarifies that nurses remain accountable for all decisions, even when using AI systems (American Nurses Association, 2022)."""
    story.append(Paragraph(p6_text, styles['BodyText']))
    
    limitations = [
        "AI cannot understand nuance, irony, or complex metaphors",
        "AI training data may be outdated or incomplete",
        "AI may reflect biases that perpetuate health disparities",
        "AI cannot replace the therapeutic nurse-patient relationship",
        "AI should never be used for actual patient care decisions during clinical practice"
    ]
    for limitation in limitations:
        story.append(Paragraph(f"• {limitation}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Ethical Considerations
    story.append(Paragraph("Ethical Considerations", styles['SectionHeader']))
    ethics_text = """When using AI for nursing education, always maintain academic integrity. Never submit AI-generated work as your own. Follow your institution's policies on AI use. Be transparent about how AI contributed to your learning. Remember that the goal is to develop your own competence, not to outsource your thinking."""
    story.append(Paragraph(ethics_text, styles['BodyText']))
    
    ethics_emphasis = """The work you submit must be authentically yours. Using AI to augment learning is appropriate; copying AI output verbatim is academic dishonesty (Elon University & Association of American Colleges and Universities, 2025)."""
    story.append(Paragraph(ethics_emphasis, styles['BodyText']))
    story.append(Spacer(1, 0.3*inch))
    
    # References
    story.append(Paragraph("References", styles['SectionHeader']))
    refs = [
        "American Nurses Association. (2022). <i>The ethical use of artificial intelligence in nursing practice</i>. https://www.nursingworld.org/",
        "Elon University & Association of American Colleges and Universities. (2025). <i>AI-U student guide to artificial intelligence 2025</i>. https://www.studentguidetoAI.org",
        "Riley, C. (2024). Incorporating artificial intelligence into nursing education: Challenges and recommendations. <i>Leader to Leader, Spring 2024</i>. National Council of State Boards of Nursing. https://www.ncsbn.org/"
    ]
    for ref in refs:
        story.append(Paragraph(ref, styles['Reference']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


if __name__ == "__main__":
    print("Generating Professional PDF Guides with Clinical Mindset Brand...")
    print("=" * 60)
    
    # Generate all 5 PDFs
    generate_prompt_templates_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/prompt-templates.pdf")
    generate_ai_ethics_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/ai-ethics.pdf")
    generate_study_progression_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/study-progression.pdf")
    generate_nclex_generator_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/nclex-generator.pdf")
    generate_guiding_conversations_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/guiding-conversations.pdf")
    
    print("=" * 60)
    print("✅ All 5 Professional PDF Guides Generated Successfully!")
    print("\nGenerated Files:")
    print("1. prompt-templates.pdf - Prompt Templates by Study Type")
    print("2. ai-ethics.pdf - AI Ethics in Nursing Practice")
    print("3. study-progression.pdf - Study Progression Checklist")
    print("4. nclex-generator.pdf - NCLEX-Style Practice Question Generator")
    print("5. guiding-conversations.pdf - Guiding AI Conversations")


def generate_tool_selection_workflow_pdf(output_path):
    """Generate AI Tool Selection Workflow PDF with flowchart and decision tree."""
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=0.75*inch,
        leftMargin=0.75*inch,
        topMargin=0.75*inch,
        bottomMargin=0.75*inch
    )
    
    styles = create_styles()
    story = []
    
    # Title
    story.append(Paragraph("AI Tool Selection Workflow", styles['MainTitle']))
    story.append(Paragraph("Choosing the Right Tool for Your Learning Need", styles['Subtitle']))
    story.append(Spacer(1, 0.2*inch))
    
    # Introduction
    intro = """Different AI tools excel at different tasks. This workflow guide helps you select the most appropriate tool based on your current learning objective, whether you're memorizing facts, understanding concepts, applying knowledge, or developing critical thinking skills."""
    story.append(Paragraph(intro, styles['BodyText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Quick Reference Table
    story.append(Paragraph("Quick Reference: Tools by Purpose", styles['SectionHeader']))
    
    # Create quick reference table
    table_data = [
        [Paragraph("<b>Learning Goal</b>", styles['BodyText']), 
         Paragraph("<b>Recommended Tool</b>", styles['BodyText']),
         Paragraph("<b>Why This Tool?</b>", styles['BodyText'])],
        [Paragraph("Memorize facts, terms, lab values", styles['BodyText']), 
         Paragraph("Quizlet", styles['BodyText']),
         Paragraph("Spaced repetition optimizes memory retention", styles['BodyText'])],
        [Paragraph("Understand complex concepts", styles['BodyText']), 
         Paragraph("BoodleBox or Gemini", styles['BodyText']),
         Paragraph("Conversational AI explains \"why\" and \"how\"", styles['BodyText'])],
        [Paragraph("Turn textbooks into audio", styles['BodyText']), 
         Paragraph("NotebookLM", styles['BodyText']),
         Paragraph("Generates study podcasts from documents", styles['BodyText'])],
        [Paragraph("Break down complex tasks", styles['BodyText']), 
         Paragraph("Goblin Tools", styles['BodyText']),
         Paragraph("Simplifies overwhelming assignments", styles['BodyText'])],
        [Paragraph("Practice clinical scenarios", styles['BodyText']), 
         Paragraph("BoodleBox or Gemini", styles['BodyText']),
         Paragraph("Generates case studies and NGN questions", styles['BodyText'])],
        [Paragraph("Compare multiple AI perspectives", styles['BodyText']), 
         Paragraph("BoodleBox", styles['BodyText']),
         Paragraph("Access ChatGPT, Claude, Gemini in one place", styles['BodyText'])],
        [Paragraph("Collaborate with study group", styles['BodyText']), 
         Paragraph("BoodleBox", styles['BodyText']),
         Paragraph("Share conversations with peers/professors", styles['BodyText'])],
    ]
    
    # Create table
    table = Table(table_data, colWidths=[2*inch, 1.8*inch, 2.7*inch])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), NAVY_BLUE),
        ('TEXTCOLOR', (0, 0), (-1, 0), WHITE),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
        ('TOPPADDING', (0, 0), (-1, 0), 10),
        ('GRID', (0, 0), (-1, -1), 1, DARK_GREY),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [WHITE, LIGHT_GREY])
    ]))
    story.append(table)
    story.append(Spacer(1, 0.3*inch))
    
    # Decision Tree
    story.append(Paragraph("Decision Tree: Finding Your Tool", styles['SectionHeader']))
    story.append(Spacer(1, 0.1*inch))
    
    # Step 1
    story.append(Paragraph("Step 1: What is your primary learning objective right now?", styles['SubsectionHeader']))
    objectives = [
        "<b>A) Memorization</b> - I need to remember facts, terms, medications, lab values",
        "<b>B) Deep Learning</b> - I need to understand concepts, mechanisms, and connections",
        "<b>C) Application</b> - I need to apply knowledge to patient scenarios and care plans",
        "<b>D) Critical Thinking</b> - I need to develop clinical judgment and prioritization skills"
    ]
    for obj in objectives:
        story.append(Paragraph(f"• {obj}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Path A: Memorization
    story.append(Paragraph("If you chose A (Memorization):", styles['NumberedPrinciple']))
    path_a = """<b>→ Use Quizlet</b> for flashcard-based spaced repetition. Quizlet's algorithm optimizes review timing to maximize long-term retention. Create your own flashcards or search for existing nursing sets."""
    story.append(Paragraph(path_a, styles['BodyText']))
    alt_a = """<i>Alternative:</i> Use BoodleBox or Gemini to generate flashcards by prompting: "Create 20 flashcards about [TOPIC] with clinical examples."
"""
    story.append(Paragraph(alt_a, styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Path B: Deep Learning
    story.append(Paragraph("If you chose B (Deep Learning):", styles['NumberedPrinciple']))
    story.append(Paragraph("<b>Step 2: What type of content are you studying?</b>", styles['BodyText']))
    content_types = [
        "<b>Dense textbook chapters or research articles</b> → Use <b>NotebookLM</b>. Upload your documents and generate an audio podcast that explains concepts conversationally. Perfect for learning while commuting or exercising.",
        "<b>Complex concepts that need explanation</b> → Use <b>BoodleBox or Gemini</b>. Ask iterative questions like \"Why does this happen?\" and \"How does this connect to [other concept]?\" BoodleBox advantage: Compare explanations from multiple AI models.",
        "<b>Overwhelming assignments or study plans</b> → Use <b>Goblin Tools</b>. Break large tasks into manageable steps and estimate time needed for each."
    ]
    for ct in content_types:
        story.append(Paragraph(f"• {ct}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Path C: Application
    story.append(Paragraph("If you chose C (Application):", styles['NumberedPrinciple']))
    path_c = """<b>→ Use BoodleBox or Gemini</b> to generate practice scenarios. Prompt: "Create a realistic patient case involving [CONDITION]. Include history, vitals, and lab values. Ask me to develop a care plan." Then iterate by requesting feedback on your responses."""
    story.append(Paragraph(path_c, styles['BodyText']))
    boodlebox_adv = """<i>BoodleBox advantage:</i> Generate the same scenario with ChatGPT, Claude, and Gemini to see different perspectives on interventions and priorities."""
    story.append(Paragraph(boodlebox_adv, styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Path D: Critical Thinking
    story.append(Paragraph("If you chose D (Critical Thinking):", styles['NumberedPrinciple']))
    path_d = """<b>→ Use BoodleBox or Gemini</b> to practice NGN-style clinical judgment scenarios. Prompt: "Create a clinical judgment scenario using the NCSBN model with: Recognize Cues, Analyze Cues, Prioritize Hypotheses, Generate Solutions, Take Action, and Evaluate Outcomes." Work through each step, then request critique."""
    story.append(Paragraph(path_d, styles['BodyText']))
    priority_practice = """For prioritization practice, prompt: "I have four patients: [describe each]. Help me prioritize using ABCs and Maslow's hierarchy. Critique my reasoning." """
    story.append(Paragraph(priority_practice, styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Tool-Specific Strengths
    story.append(Paragraph("Tool-Specific Strengths", styles['SectionHeader']))
    
    # BoodleBox
    story.append(Paragraph("BoodleBox (Recommended)", styles['SubsectionHeader']))
    boodlebox_strengths = [
        "<b>Multi-model access:</b> Compare ChatGPT, Claude, Gemini, and 500+ specialized bots in one interface",
        "<b>Educational focus:</b> Built specifically for students with FERPA compliance and SOC 2 certification",
        "<b>Collaboration:</b> Share conversations with study groups, professors, or clinical instructors",
        "<b>Environmental sustainability:</b> 96% token reduction compared to standard AI usage",
        "<b>Data security:</b> Your conversations don't train AI models; privacy protected",
        "<b>Free tier:</b> Unlimited basic model usage + 5 premium prompts/day",
        "<b>Lifelong access:</b> Keep your account after graduation"
    ]
    for strength in boodlebox_strengths:
        story.append(Paragraph(f"• {strength}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Gemini
    story.append(Paragraph("Gemini (Alternative)", styles['SubsectionHeader']))
    gemini_strengths = [
        "<b>Unlimited free usage:</b> No daily limits on conversations",
        "<b>Google integration:</b> Works seamlessly with Google Workspace",
        "<b>Strong reasoning:</b> Excellent for complex pathophysiology explanations",
        "<b>Accessibility:</b> No account required for basic use"
    ]
    for strength in gemini_strengths:
        story.append(Paragraph(f"• {strength}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # NotebookLM
    story.append(Paragraph("NotebookLM", styles['SubsectionHeader']))
    notebooklm_strengths = [
        "<b>Document-based learning:</b> Upload PDFs, textbooks, lecture notes",
        "<b>Audio generation:</b> Creates conversational podcasts from dense text",
        "<b>Source grounding:</b> All responses cite specific sections of your documents",
        "<b>Study guide creation:</b> Generates summaries, FAQs, and key points",
        "<b>Best for:</b> Turning reading assignments into audio study sessions"
    ]
    for strength in notebooklm_strengths:
        story.append(Paragraph(f"• {strength}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Goblin Tools
    story.append(Paragraph("Goblin Tools", styles['SubsectionHeader']))
    goblin_strengths = [
        "<b>Task breakdown:</b> Splits overwhelming projects into manageable steps",
        "<b>Time estimation:</b> Helps plan study sessions realistically",
        "<b>Accessibility:</b> Designed for neurodivergent learners but helpful for everyone",
        "<b>Best for:</b> Managing complex assignments, care plan projects, research papers"
    ]
    for strength in goblin_strengths:
        story.append(Paragraph(f"• {strength}", styles['BulletText']))
    story.append(Spacer(1, 0.15*inch))
    
    # Quizlet
    story.append(Paragraph("Quizlet", styles['SubsectionHeader']))
    quizlet_strengths = [
        "<b>Spaced repetition:</b> Algorithm optimizes review timing for memory retention",
        "<b>Multiple study modes:</b> Flashcards, tests, matching games",
        "<b>Community sets:</b> Access millions of existing nursing flashcard sets",
        "<b>Best for:</b> Memorizing medications, lab values, terminology, anatomy"
    ]
    for strength in quizlet_strengths:
        story.append(Paragraph(f"• {strength}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Combining Tools
    story.append(Paragraph("Combining Tools for Maximum Effectiveness", styles['SectionHeader']))
    combining_intro = """The most effective study strategy uses multiple tools in sequence:"""
    story.append(Paragraph(combining_intro, styles['BodyText']))
    
    workflow_example = [
        "<b>Week 1 (Foundation Building):</b>",
        "  • Upload lecture notes to <b>NotebookLM</b> → Listen to audio podcast",
        "  • Ask <b>BoodleBox</b> \"why\" questions about confusing concepts",
        "  • Create flashcards in <b>Quizlet</b> for key terms and facts",
        "",
        "<b>Week 2 (Deep Learning):</b>",
        "  • Use <b>BoodleBox</b> to explain pathophysiology mechanisms",
        "  • Compare explanations from ChatGPT, Claude, and Gemini",
        "  • Review Quizlet flashcards daily (spaced repetition)",
        "",
        "<b>Week 3 (Application & Training):</b>",
        "  • Request case scenarios from <b>BoodleBox</b>",
        "  • Practice care planning and SBAR communication",
        "  • Use <b>Goblin Tools</b> to break down complex assignments",
        "",
        "<b>Week 4 (Exam Prep):</b>",
        "  • Generate NGN practice questions with <b>BoodleBox</b>",
        "  • Final review with <b>Quizlet</b>",
        "  • Practice prioritization scenarios with <b>BoodleBox</b>"
    ]
    for step in workflow_example:
        story.append(Paragraph(step, styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Common Mistakes
    story.append(Paragraph("Common Tool Selection Mistakes", styles['SectionHeader']))
    mistakes = [
        "<b>Using only one tool:</b> Each tool has specific strengths; combine them strategically",
        "<b>Skipping foundation building:</b> Don't jump to practice questions before understanding concepts",
        "<b>Over-relying on AI:</b> Always verify clinical information with authoritative sources",
        "<b>Not iterating:</b> AI conversations work best with follow-up questions and refinement",
        "<b>Ignoring collaboration features:</b> BoodleBox's sharing capabilities enhance group study"
    ]
    for mistake in mistakes:
        story.append(Paragraph(f"• {mistake}", styles['BulletText']))
    story.append(Spacer(1, 0.25*inch))
    
    # Final Recommendation
    story.append(Paragraph("Final Recommendation", styles['SectionHeader']))
    final = """For most nursing students, <b>BoodleBox</b> offers the best combination of features: multi-model access, educational focus, collaboration tools, and environmental sustainability. Use it as your primary conversational AI tool, supplemented by <b>NotebookLM</b> for document-based learning, <b>Quizlet</b> for memorization, and <b>Goblin Tools</b> for task management."""
    story.append(Paragraph(final, styles['BodyText']))
    
    remember = """Remember: The best tool is the one that matches your current learning objective. Reassess your needs regularly and switch tools as you progress through Foundation Building to Training Your Brain."""
    story.append(Paragraph(remember, styles['BodyText']))
    
    # Build PDF
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"✓ Generated: {output_path}")


# Update main execution to include 6th PDF
if __name__ == "__main__":
    print("Generating Professional PDF Guides with Clinical Mindset Brand...")
    print("=" * 60)
    
    # Generate all 6 PDFs
    generate_prompt_templates_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/prompt-templates.pdf")
    generate_ai_ethics_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/ai-ethics.pdf")
    generate_study_progression_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/study-progression.pdf")
    generate_nclex_generator_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/nclex-generator.pdf")
    generate_guiding_conversations_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/guiding-conversations.pdf")
    generate_tool_selection_workflow_pdf("/home/ubuntu/nursing-ai-study-guide/client/public/tool-selection-workflow.pdf")
    
    print("=" * 60)
    print("✅ All 6 Professional PDF Guides Generated Successfully!")
    print("\nGenerated Files:")
    print("1. prompt-templates.pdf - Prompt Templates by Study Type")
    print("2. ai-ethics.pdf - AI Ethics in Nursing Practice")
    print("3. study-progression.pdf - Study Progression Checklist")
    print("4. nclex-generator.pdf - NCLEX-Style Practice Question Generator")
    print("5. guiding-conversations.pdf - Guiding AI Conversations")
    print("6. tool-selection-workflow.pdf - AI Tool Selection Workflow")
