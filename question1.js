
        document.getElementById("Execute").addEventListener("click", function() {
            let sentence = document.getElementById("sentence").value;
            let Wordsinsentence = sentence.split(" ");
            let WordsNoSpecialChar = [];

            for (let i = 0; i < Wordsinsentence.length; i++) {
                let word = Wordsinsentence[i].replace(/[^a-zA-Z0-9]/g, "");
                if (word !== "") {
                    WordsNoSpecialChar.push(word);
                }
            }

            document.getElementById("sent-count").value = WordsNoSpecialChar.length;

            let worDs = document.getElementById("words");
            worDs.innerHTML = "";

            for (let i = 0; i < WordsNoSpecialChar.length; i++) 
                {
                 worDs.innerHTML += "<span style='text-decoration:underline;'>" + WordsNoSpecialChar[i] + "</span> ";
                }
        });
    