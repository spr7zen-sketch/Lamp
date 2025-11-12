const programs = [
  {
    title: "1. Armstrong Number",
    code: `<html>
<head><title>Armstrong Number</title></head>
<body>
<form method="post">
<table border="1">
<tr><td>Enter Number:</td><td><input type="number" name="number"></td></tr>
<tr><td></td><td><input type="submit" value="Submit" name="Submit"></td></tr>
<?php 
if (isset($_POST['number'])) {
  $a = $_POST['number'];
  $number = $a;
  $sum = 0;
  while ($number != 0) {
    $r = $number % 10;
    $sum = $sum + pow($r, strlen($a));
    $number = (int)($number / 10);
  }
  if ($a == $sum)
    echo "$a is an Armstrong Number";
  else
    echo "$a is not an Armstrong Number";
}
?>
</table>
</form>
</body>
</html>`
  },
    {
  title:"2. Date function",
    code:`<?php
 date_default_timezone_set("Asia/Kolkata");
 $late = "its Late Night";
 $morning = "Good Morning";
 $afternoon = "Good Afternoon";
 $evening = "Good Evening";

 //get current time
 $a = date("G");
 echo "Current Time is: $a<br>";
 if ($a >= 0 && $a <= 5)
 {
 echo $late;
 }
 else if ($a >= 6 && $a <= 11)
 {
 echo $morning;
 }
 else if ($a >= 12 && $a <= 16)
 {
 echo $afternoon;
 }
 else if ($a >= 17 && $a <= 23)
 {
 echo $evening;
 }
 //get current day
 $b = date("l");
 echo "Today is $b<br>";
?>`
    }
];

const container = document.getElementById("codeContainer");

programs.forEach((p, i) => {
  const block = document.createElement("div");
  block.classList.add("code-block");

  block.innerHTML = `
    <h2>${p.title}</h2>
    <button class="copy-btn" onclick="copyCode(${i})">Copy</button>
    <pre><code id="code${i}">${p.code.replace(/</g, "&lt;")}</code></pre>
  `;

  container.appendChild(block);
});

function copyCode(i) {
  const text = document.getElementById(`code${i}`).innerText;
  navigator.clipboard.writeText(text);
  alert("Code copied!");
}
