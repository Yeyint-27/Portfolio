// Joint control firmware  [EXAMPLE FILE: replace with Q-rot's real firmware]
// Moves one stepper-driven joint to a target angle sent over serial.

#include <AccelStepper.h>

const int STEP_PIN = 2;
const int DIR_PIN = 3;
const float STEPS_PER_REV = 200.0 * 16;  // 1.8° motor, 1/16 microstepping
const float GEAR_RATIO = 20.0;           // cycloidal reducer

AccelStepper joint(AccelStepper::DRIVER, STEP_PIN, DIR_PIN);

long angleToSteps(float degrees) {
  return lround(degrees / 360.0 * STEPS_PER_REV * GEAR_RATIO);
}

void setup() {
  Serial.begin(115200);
  joint.setMaxSpeed(4000);
  joint.setAcceleration(2000);
}

void loop() {
  if (Serial.available()) {
    float target = Serial.parseFloat();  // e.g. send "45" for 45°
    joint.moveTo(angleToSteps(target));
  }
  joint.run();
}
