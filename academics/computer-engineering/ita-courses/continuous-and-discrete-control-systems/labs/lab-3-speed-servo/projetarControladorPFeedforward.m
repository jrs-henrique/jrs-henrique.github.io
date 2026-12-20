function controlador = projetarControladorPFeedforward(planta, requisitos)
% P + feedforward design for the speed servomotor, neglecting the current
% dynamics (L ~ 0). Requirements: time constant tau and zero steady-state
% error for a step reference.
%
% With L ~ 0:  Jeq*dw/dt + (Beq + Kt^2/R)*w = (Kt/R)*V
% V = Kp*(r - w) + Kf*r  =>  closed-loop time constant
%   tau = Jeq / (Beq + Kt^2/R + Kt*Kp/R)
% and unit DC gain requires  Kt*(Kp + Kf)/R = Beq + Kt^2/R + Kt*Kp/R.

R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

controlador.Kp = (Jeq*R/requisitos.tau - Kt^2 - Beq*R) / Kt;
controlador.Kf = (Beq*R + Kt^2) / Kt;

end
