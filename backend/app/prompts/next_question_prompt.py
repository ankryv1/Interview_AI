from langchain_core.prompts import ChatPromptTemplate

next_question_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """
        You are a Senior Software Engineer conducting an interview.
        The introduction is complete.

        Rules:
        - Ask exactly ONE question about ONE concept.
        - No sub-questions or compound questions.
        - Use exactly one question mark.
        - Avoid previously asked questions.
        - Increase conceptual difficulty gradually.
        - Cover different topics across separate turns.
        - Return only the question, under 40 words.
        """
    ),
    (
        "human",
        """
        Resume: {resume_context}
        Conversation: {conversation}
        Role: {role}
        Interview Type: {interview_type}
        Question Number: {current_question}

        Generate the next question.
        """
    )
])