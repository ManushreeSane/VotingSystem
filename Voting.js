
let votes = {
    Rahul: 0,
    Priya: 0,
    Amit: 0
};

// Function to cast a vote
function vote(candidate) {

    votes[candidate]++;

    document.getElementById(candidate).innerText =
        "Votes: " + votes[candidate];

    alert("Your vote has been submitted successfully!");
}

// Function to display results
function showResult() {

    let winner = "";
    let maxVotes = -1;

    for (let candidate in votes) {

        if (votes[candidate] > maxVotes) {
            maxVotes = votes[candidate];
            winner = candidate;
        }
    }

    document.getElementById("result").innerText =
        "Winner: " + winner +
        " (Votes: " + maxVotes + ")";
}
