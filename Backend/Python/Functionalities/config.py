from logging import config
from pathlib import Path




#Fields the progrm can create: Meaning/Sentence/Sentence Meaning/Notes, Notes Pinyin, 
#Character Info, Sentence Pronunciation, Word Ruby
#Add/Remove fields from this list so the program knows what it should and should not generate
generated_fields = [

    "Meaning/Sentence/Sentence Meaning/Notes", #REQUIRED. Generates word translation, and example sentence, and notes on the word
    "Notes Pinyin", #Adds ruby pinyin for the notes
    "Sentence Pronunciation", #Adds ruby pinyin field for how to pronunce the sentence
    "Word Pronunciation" #Adds a field for how to pronunce the word using ruby pinyin

]

#Allowed vocabulary for sentence generaation
core_vocab_length = 175 #How many of the most common words (first cards) so sentences can still use gramatical words even later on)
recent_vocab_length = 120 #How much of the the words before the current word that the model can use
scaffolding_words =  [ "猫", "水","苹果","是", "我", "人" ] #Simple, concreate words the user alreaady knows so the earlier sentences have a base vocabulary to work with





#Technical variable 
prompt_batch_size = 10 #How many cards the AI will generate fields for per prompt

#These settings are currently Cheapest models for testing purposes
model="gpt-6-luna" #The final generation used model="gpt-5.6-terra",
reasoning_effort="none"#The final generation used reasoning_effort=medium



#File loctions
BASE_DIR = Path(__file__).resolve().parent.parent
INPUT_DATA_DIR = BASE_DIR / "Input Data" #Directory for "Input Data" folder
OUTPUT_DATA_DIR = BASE_DIR / "Output Data" #Directory for "Output Data" Folder
FREQUENCY_LIST_PATH = INPUT_DATA_DIR / "raw_frequency_list.csv" #Used for generating the ORIGINAL_CARDS_OUTPUT file
ORIGINAL_CARDS_PATH = INPUT_DATA_DIR / "cards.csv" #(The original csv file that can have preloaded data)
CHAR_DICT_PATH = INPUT_DATA_DIR / "dictionary.jsonl" #Used to reference the bharacter breakdown dataset
FIELD_DATA_OUTPUT_PATH = OUTPUT_DATA_DIR / "output.csv" #The final output for the generated script.
PROMPT_OUTPUT_PATH = OUTPUT_DATA_DIR / "prompt_output.txt" #The output of the prompt the system generated. Useful for debuging
FINAL_OUTPUT = OUTPUT_DATA_DIR / "Final Output.csv" #The final csv output file generated








#region prompts
def system_prompt(core_vocab):
    """Forms system prompt for the OpenAI API request.
    Args:
        core_vocab (list): Highest-frequency words the learner already
            knows, always allowed. Includes merged-in scaffolding words for
            the first ~130 entries; purely rank-driven after that.
    Returns:
        str: The system prompt for the OpenAI API request.
    """

    return f""" Instert system prompt here

CORE_VOCAB: {core_vocab} """

#Outputs the user prompt
def user_prompt (target_words, recent_vocab):
    user_prompt = f"""
    RECENT_VOCAB: \n {recent_vocab}
    TARGET_WORDS: \n {target_words}"""
    
    return user_prompt

#endregion

