"""
Cycloid disc profile generator  [EXAMPLE FILE: replace with your own code]

Generates (x, y) points for a cycloidal reducer disc, which can be
imported into SolidWorks as a curve (Insert > Curve > Curve Through XYZ Points).
"""
import math

# ---- Design parameters (edit to match your design) ----
R = 30.0      # pin circle radius (mm)
Rr = 2.5      # pin (roller) radius (mm)
N = 21        # number of pins -> reduction ratio = N - 1
E = 1.0       # eccentricity (mm)
POINTS = 720  # resolution of the profile


def cycloid_point(t: float) -> tuple[float, float]:
    """Point on the disc profile at parameter t (radians)."""
    psi = math.atan2(
        math.sin((1 - N) * t),
        (R / (E * N)) - math.cos((1 - N) * t),
    )
    x = R * math.cos(t) - Rr * math.cos(t + psi) - E * math.cos(N * t)
    y = -R * math.sin(t) + Rr * math.sin(t + psi) + E * math.sin(N * t)
    return x, y


def main() -> None:
    with open("cycloid_profile.txt", "w") as f:
        for i in range(POINTS + 1):
            t = 2 * math.pi * i / POINTS
            x, y = cycloid_point(t)
            f.write(f"{x:.4f}mm\t{y:.4f}mm\t0mm\n")
    print(f"Wrote {POINTS + 1} points. Reduction ratio = {N - 1}:1")


if __name__ == "__main__":
    main()
