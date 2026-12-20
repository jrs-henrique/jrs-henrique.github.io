function [A, B] = questao3(ymax, m, b, g, Kf, y0)
% Magnetic levitator:  y' = v,   m v' = Kf u^2/(ymax - y)^2 - b v - m g
% Linearised around v0 = 0, u0 = sqrt(m g / Kf) (ymax - y0).
A = [0,                 1;
     2*g/(ymax - y0),  -b/m];
B = [0;
     2*sqrt(Kf*g) / ((ymax - y0) * sqrt(m))];
end
