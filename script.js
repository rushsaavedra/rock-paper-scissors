function getComputerChoice (max){
            const num = Math.floor(Math.random() * max);
            if (num == 0) return "rock";
            if (num == 1) return "paper";
            if (num == 2) return "scissors";
        }

        function getHumanChoice (choice){
            const move = choice.toLowerCase();
            if (move == 'rock'|| move == 'paper' || move == 'scissors'.toLowerCase())            
            return move;
        }


        function playGame(){
            let humanScore = 0;
            let computerScore = 0;
            function playRound(humanChoice, computerChoice){ 
                humanChoice = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
                computerChoice = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);
                if (humanChoice === computerChoice) {
                    return "It's a tie!";
                }

                if (
                    (humanChoice === 'Rock' && computerChoice === 'Scissors') ||
                    (humanChoice === 'Paper' && computerChoice === 'Rock') ||
                    (humanChoice === 'Scissors' && computerChoice === 'Paper')
                ) {
                    humanScore++;
                    return 'You win! ' + humanChoice + ' beats ' + computerChoice + '!';
                } 
    
                computerScore++;
                return 'You lose! ' + computerChoice + ' beats ' + humanChoice + '!';
            }
            console.log('Rock Paper Scissors');
            for (let i=0; i<5; i++){
            input = prompt();

            const humanSelection = getHumanChoice(input);
            const computerSelection = getComputerChoice(3);

            console.log('You chose: ' + humanSelection);        
            console.log('CPU chose: ' + computerSelection);
            
            console.log(playRound(humanSelection, computerSelection));
            }
            console.log('Your score: ' + humanScore);        
            console.log('CPU score: ' + computerScore);
        }
        playGame();