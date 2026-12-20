import numpy as np
from World import *   # game world and constants (GRAVITY, ...), from the course code


def PV_Discrete_Control_CMAES(world, params):
    """Flap / do not flap, from four gains found by CMA-ES."""
    g = GRAVITY
    m = world.getBirdMass()

    Kp = params[0]                                   # height error
    Kv = params[1]                                   # vertical speed
    Kx = params[2]                                   # distance to the next pipe
    F_threshold = 1300 + 400 * np.tanh(0.5 * params[3])

    Hr = world.getNextGapPosition()                  # reference height: centre of the gap
    H = world.getBirdHeight()
    x = world.getNextPipeDistance()
    Hdot_r = 0
    Hdot = world.getBirdSpeed()

    # PD-like part without the proportional term
    u = Kv * (Hdot_r - Hdot) - m * g + Kx * x

    # Proportional term with saturation and amplification
    if Kp * (Hr - H) > 7000:
        u += 7000                                    # saturated
    elif Kp * (Hr - H) < -3000:
        u -= 20000                                   # far above the gap: never flap
    else:
        u += Kp * (Hr - H)

    # The bird only has a discrete command: flap if the force passes a threshold
    if u > F_threshold:
        world.getMyBird().fly(True)
