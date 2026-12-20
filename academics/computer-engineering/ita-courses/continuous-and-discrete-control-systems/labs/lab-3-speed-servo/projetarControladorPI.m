function controlador = projetarControladorPI(planta, requisitos)
% PI + prefilter design for the speed servomotor, neglecting L.
% Requirements: rise time tr (0 to 100%) and overshoot Mp.
%
% Closed-loop polynomial (L ~ 0):
%   R*Jeq*s^2 + (R*Beq + Kt^2 + Kt*Kp)*s + Kt*Ki
% matched with  s^2 + 2*xi*wn*s + wn^2.

R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

xi = -log(requisitos.Mp) / sqrt(pi^2 + log(requisitos.Mp)^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));

controlador.Ki = wn^2 * R * Jeq / Kt;
controlador.Kp = (2*xi*wn*R*Jeq - R*Beq - Kt^2) / Kt;

end
