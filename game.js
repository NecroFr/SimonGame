var userClickedPattern = [];
var gamePattern = [];
var colors = ["red", "blue", "green", "yellow"]
var level = 0;
var gameStarted = false;

$(".btn").click(clickHandler)

$(document).keydown(function(){
    if(!gameStarted)
    {
        gameStarted = true;
        nextSequence();
    }
});

function nextSequence()
{
    userClickedPattern = [];
    level++;
    $("h1").text("Level "+level); 
    var num = Math.floor(Math.random()*4);
    var chosenColor = colors[num];
    gamePattern.push(chosenColor);
    $("#"+chosenColor).fadeIn(200).fadeOut(200).fadeIn(200);
    playSound(chosenColor);
}

function clickHandler()
{
    var color = $(this).attr("id");
    userClickedPattern.push(color);
    playSound(color);
    animatePress(color);
    checkAnswer(userClickedPattern.length-1)
}

function playSound(name)
{
    var sound = new Audio("sounds/" + name + ".mp3");
    sound.play();
}

function animatePress(currColor)
{
    $("#"+currColor).addClass("pressed");
    setTimeout(function(){
        $("#" + currColor).removeClass("pressed");
    },200);
}

function checkAnswer(currLevel)
{
    if (gamePattern[currLevel] === userClickedPattern[currLevel]) 
    {
        // console.log("success");
        if (userClickedPattern.length === gamePattern.length)
        {
            setTimeout(function () {
            nextSequence();
            }, 1000);
        }
    }
    else 
    {
        // console.log("wrong");
        playSound("wrong")
        $("body").addClass("game-over");
        setTimeout(function () {
            $("body").removeClass("game-over");
        }, 200);
        $("#level-title").text("Game Over, Press Any Key to Restart");
        startOver();
    }
}

function startOver()
{
    level = 0;
    gamePattern = [];
    gameStarted = false;
}