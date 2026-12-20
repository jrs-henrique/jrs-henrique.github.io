function [m, b] = identificarCruiseControl(f, t, v)
% [m, b] = identificarCruiseControl(f, t, v)
% System identification of the cruise control plant  m*dv/dt + b*v = f.
% Experiment: constant force f, car starting at rest, speed v measured at
% the times t (vectors). Returns the mass m and the damping coefficient b.

% Steady-state speed: v_inf = f / b
v_inf = v(end);
b = f / v_inf;

% Time constant from one sample where the data is already informative:
% v(t) = (f/b) * (1 - exp(-t/tau))  =>  tau = t / (ln(f) - ln(f - b*v))
k = 10;
tau = t(k) / (log(f) - log(f - b*v(k)));

% tau = m / b
m = tau * b;

end
