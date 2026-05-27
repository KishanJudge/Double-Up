def isVowel(char):
    vowels = ["a", "e", "i", "o", "u"]
    if char.lower() in vowels:
        return True
    else:
        return False
    

def doubleUp(word):
    i = 0
    while i < len(word):
        if isVowel(word[i]):
            word = word[:i] + word[i] + word[i:]
            i += 1
        i += 1

    return word

myWord = input("Enter: ")
print(doubleUp(myWord))

