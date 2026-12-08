"""
Inverse kinematics  [EXAMPLE FILE: replace with Q-rot's real code]

Planar 2-link arm: joint angles that place the end effector at (x, y).
"""
import math

L1 = 200.0  # upper arm length (mm)
L2 = 150.0  # forearm length (mm)


def solve_ik(x: float, y: float, elbow_up: bool = True) -> tuple[float, float]:
    """Return (shoulder, elbow) angles in degrees."""
    d2 = x * x + y * y
    cos_elbow = (d2 - L1 * L1 - L2 * L2) / (2 * L1 * L2)
    if abs(cos_elbow) > 1:
        raise ValueError("Target is out of reach")

    elbow = math.acos(cos_elbow) * (-1 if elbow_up else 1)
    shoulder = math.atan2(y, x) - math.atan2(L2 * math.sin(elbow), L1 + L2 * math.cos(elbow))
    return math.degrees(shoulder), math.degrees(elbow)


if __name__ == "__main__":
    print(solve_ik(250, 100))
