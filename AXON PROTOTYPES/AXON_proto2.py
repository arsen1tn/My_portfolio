import random
from nltk.corpus import wordnet
import json
import os

nouns = [v.name().split(".")[0] for v in wordnet.all_synsets('n')]
nouns = [w for w in nouns if "_" not in w and len(w) < 12] + ["hello", "hi"]

verbs = [v.name().split(".")[0] for v in wordnet.all_synsets('v')]
verbs = list(set(verbs))

adjectives = [a.name().split(".")[0] for a in wordnet.all_synsets('a')]
adjectives = list(set(adjectives))

memory_file = "memory.json"

if os.path.exists(memory_file):
    with open(memory_file, "r", encoding="utf-8") as f:
        memory = json.load(f)
else:
    memory = []

def get_keywords(text):
    words = text.lower().split()
    keywords = [word for word in words if word in nouns or word in verbs or word in adjectives]
    return keywords

def generate_sentence(user_input):
    words = user_input.lower().split()
    
    # If user says nothing useful → fallback
    if not words:
        return random.choice(nouns) + " " + random.choice(verbs) + "."

    # Pick a word from user input
    user_word = random.choice(words)

    # Build a simple sentence structure
    sentence = []

    # Start with user word sometimes
    if random.random() < 0.7:
        sentence.append(user_word)
    else:
        sentence.append(random.choice(nouns))

    # Add verb
    sentence.append(random.choice(verbs))

    # Maybe add adjective
    if random.random() < 0.5:
        sentence.append(random.choice(adjectives))

    # End with noun or user word
    if random.random() < 0.5:
        sentence.append(random.choice(nouns))
    else:
        sentence.append(user_word)

    return " ".join(sentence) + "."
    

def save_memory():
    with open(memory_file, "w", encoding="utf-8") as f:
        json.dump(memory, f, ensure_ascii=False, indent=2)
        
while True:
    user_input = input("You: ")
    memory.append({"text": user_input})
    # Generate AI response
    response = generate_sentence(user_input)
    print("AI:", response)
    save_memory()