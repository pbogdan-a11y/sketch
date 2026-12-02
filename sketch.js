
let person1 = false;
let person2 = false;

let rings1 = [];
let rings2 = [];
let combinedRings = [];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(15, 18, 30);

  // PERSON 1 ONLY
  if (person1 && !person2) {
    drawPattern(rings1, 220, 300);
  }

  // PERSON 2 ONLY
  else if (!person1 && person2) {
    drawPattern(rings2, 380, 300);
  }

  // BOTH PEOPLE PARTICIPATE
  else if (person1 && person2) {

    // Blend colors where patterns overlap
    blendMode(ADD);

    drawPattern(rings1, 300, 300);
    drawPattern(rings2, 300, 300);
    drawPattern(combinedRings, 300, 300);

    blendMode(BLEND);
  }

  // STARTING STATE
  else {
    fill(255);
    noStroke();
    textAlign(CENTER);
    textSize(20);
    text("Press A or L to begin", 300, 300);
  }

  // INSTRUCTIONS
  noStroke();
  fill(255);
  textAlign(CENTER);
  textSize(14);
  text("A = Person 1    L = Person 2    R = Reset", 300, 570);
}


// GENERATE A RANDOM PATTERN
function createPattern(r, g, b, numberOfRings) {

  let newRings = [];

  for (let i = 0; i < numberOfRings; i++) {

    let ring = {
      sizeX: random(40, 250),
      sizeY: random(60, 300),
      angle: random(TWO_PI),
      speed: random(-0.01, 0.01),
      offsetX: random(-20, 20),
      offsetY: random(-20, 20),
      r: r,
      g: g,
      b: b
    };

    newRings.push(ring);
  }

  return newRings;
}


// DRAW A PATTERN
function drawPattern(rings, x, y) {

  push();
  translate(x, y);

  noFill();
  strokeWeight(2);

  for (let i = 0; i < rings.length; i++) {

    let ring = rings[i];

    push();

    translate(ring.offsetX, ring.offsetY);

    rotate(ring.angle + frameCount * ring.speed);

    stroke(
      ring.r,
      ring.g,
      ring.b,
      100
    );

    ellipse(
      0,
      0,
      ring.sizeX,
      ring.sizeY
    );

    pop();
  }

  pop();
}


// KEYBOARD INTERACTION
function keyPressed() {

  // PERSON 1
  if (key === 'a' || key === 'A') {
    person1 = true;

    rings1 = createPattern(
      150, 100, 255, 20
    );
  }

  // PERSON 2
  if (key === 'l' || key === 'L') {
    person2 = true;

    rings2 = createPattern(
      255, 140, 100, 20
    );
  }

  // CREATE THE COOPERATIVE PATTERN
  if (person1 && person2) {
    combinedRings = createPattern(
      100, 220, 190, 15
    );
  }

  // RESET
  if (key === 'r' || key === 'R') {
    person1 = false;
    person2 = false;

    rings1 = [];
    rings2 = [];
    combinedRings = [];
  }

  return false;
}


