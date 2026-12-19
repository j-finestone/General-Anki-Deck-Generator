import datetime
if __name__ == "__main__":
    with open ("Deletable-file.txt", "w") as file:
        file.write("The file has been writen to at"+datetime.now.strftime("%H:%M:%S")+".")


