window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script2 = function()
{
  var player = GetPlayer();

// Try to load saved progress
var savedSlide = localStorage.getItem("SavedSlide");
var savedScore = localStorage.getItem("SavedScore");

// If something is saved, restore it into Storyline variables
if (savedSlide) {
    player.SetVar("SlideNumber", parseInt(savedSlide));
}
if (savedScore) {
    player.SetVar("Score", parseInt(savedScore));
}

}

window.Script3 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script4 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script5 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script6 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script7 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script8 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script9 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script10 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script11 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script12 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script13 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script14 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script15 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script16 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script17 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script18 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script19 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script20 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script21 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script22 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script23 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script24 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script25 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script26 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script27 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script28 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script29 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script30 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script31 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script32 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script33 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script34 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script35 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script36 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script37 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script38 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script39 = function()
{
  var player = GetPlayer();

// Get Storyline variables
var slideNum = player.GetVar("SlideNumber");
var score = player.GetVar("Score");

// Save them to localStorage
localStorage.setItem("SavedSlide", slideNum);
localStorage.setItem("SavedScore", score);

}

window.Script40 = function()
{
  var player = GetPlayer();

var data = {
  name: player.GetVar("LearnerName"),
  email: player.GetVar("LearnerEmail"),
  score: player.GetVar("NounsandPronounsQuiz.ScorePercent"),  // <-- this is the real score
  status: player.GetVar("NounsandPronounsQuiz.PassFail")
};

console.log("Sending data:", data);
alert("Score being sent: " + data.score); // optional test

fetch("https://script.google.com/macros/s/AKfycbyFjUfWdlOmSaBkdZxPevyuybDT4xcb93Fvw5-k62RX8UNVp7W9hFBPfCHSTpxEpS-_/exec", {
  method: "POST",
  mode: "no-cors",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
});

}

};
