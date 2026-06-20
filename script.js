function getComputerChoice (max){
            const num = Math.floor(Math.random() * max);
            if (num == 0) return "Rock";
            if (num == 1) return "Paper";
            if (num == 2) return "Scissors";
        }

        function playGame(){
            let humanScore = 0;
            let computerScore = 0;
            const resultsDiv = document.querySelector("#results");
            function playRound(humanChoice, computerChoice){

                if (humanChoice === computerChoice) {
                    resultsDiv.textContent = `It's a tie! Both chose ${humanChoice}.`;
                    return;
                }

                if (
                    (humanChoice === 'Rock' && computerChoice === 'Scissors') ||
                    (humanChoice === 'Paper' && computerChoice === 'Rock') ||
                    (humanChoice === 'Scissors' && computerChoice === 'Paper')
                ) {
                    humanScore++;
                    resultsDiv.textContent = `You win this round! ${humanChoice} beats ${computerChoice}.`;
                    return;
                } 
    
                computerScore++;
                resultsDiv.textContent = `You lose this round! ${computerChoice} beats ${humanChoice}.`;
            }

            function checkWinner() {
                if (humanScore === 5) {
                    resultsDiv.textContent = `🎉 Game Over! You win! | Score -> Player: ${humanScore} - CPU: ${computerScore}`;
                    disableButtons();
                } else if (computerScore === 5) {
                    resultsDiv.textContent = `🤖 Game Over! The Computer wins! | Score -> Player: ${humanScore} - CPU: ${computerScore}`;
                    disableButtons();
                }
            }

            function disableButtons() {
                rock.disabled = true;
                paper.disabled = true;
                scissors.disabled = true;
            }

            const rock = document.querySelector(".rock");
            rock.addEventListener('click', () => {
            const computerSelection = getComputerChoice(3);
            console.log(playRound('Rock', computerSelection));
            resultsDiv.textContent += ` | Score -> Player: ${humanScore} - CPU: ${computerScore}`
            checkWinner();
            });

            const paper = document.querySelector(".paper");
            paper.addEventListener('click', () => {
            const computerSelection = getComputerChoice(3);
            console.log(playRound('Paper', computerSelection));
            resultsDiv.textContent += ` | Score -> Player: ${humanScore} - CPU: ${computerScore}`
            checkWinner();
            });

            const scissors = document.querySelector(".scissors");
            scissors.addEventListener('click', () => {
            const computerSelection = getComputerChoice(3);
            console.log(playRound('Scissors', computerSelection));
            resultsDiv.textContent += ` | Score -> Player: ${humanScore} - CPU: ${computerScore}`
            checkWinner();
            });
        }
        playGame();