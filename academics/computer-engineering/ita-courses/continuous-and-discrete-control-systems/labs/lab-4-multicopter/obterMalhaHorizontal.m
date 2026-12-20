function dinamica = obterMalhaHorizontal(controladorX, controladorTheta, planta)
% Closed-loop transfer function X/Xr INCLUDING the pitch loop (5th order).
s = tf('s');
Kdx = controladorX.Kd;  Kpx = controladorX.Kp;  Kix = controladorX.Ki;
Kpt = controladorTheta.Kp;  Kvt = controladorTheta.Kv;
J = planta.J;  g = planta.g;

dinamica = Kix*Kpt*Kvt*g / (J*s^5 + Kvt*s^4 + Kpt*Kvt*s^3 ...
         + Kdx*Kpt*Kvt*g*s^2 + Kpt*Kpx*Kvt*g*s + Kix*Kpt*Kvt*g);
end
