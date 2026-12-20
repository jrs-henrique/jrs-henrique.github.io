function dinamica = obterMalhaVertical(controlador, planta)
% Closed-loop transfer function Z/Zr with the prefilter
% Fz = Ki / (Kd s^2 + Kp s + Ki), which cancels the PID zeros.
Kp = controlador.Kp;  Ki = controlador.Ki;  Kd = controlador.Kd;
dinamica = tf(Ki, [planta.m, Kd, Kp, Ki]);
end
