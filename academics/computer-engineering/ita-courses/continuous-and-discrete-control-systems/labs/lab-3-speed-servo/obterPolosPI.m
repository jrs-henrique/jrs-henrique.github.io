function polos = obterPolosPI(controlador, planta)
% Closed-loop poles of the servomotor with PI + prefilter, WITH inductance.
% G_R(s) = Ki*Kt / (L*Jeq*s^3 + (L*Beq + R*Jeq)*s^2
%                    + (R*Beq + Kt^2 + Kt*Kp)*s + Ki*Kt)

s = tf('s');
Kp = controlador.Kp;  Ki = controlador.Ki;
L = planta.L;  R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

GR = Ki*Kt / (L*Jeq*s^3 + (L*Beq + R*Jeq)*s^2 + (Beq*R + Kt^2 + Kp*Kt)*s + Ki*Kt);
polos = pole(GR);

end
