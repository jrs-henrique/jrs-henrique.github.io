function [Kp, Ki] = questao5()
% RC circuit, input = source voltage V, output = capacitor voltage:
% G(s) = 1 / (R C s + 1).  PI + prefilter: R C s^2 + (1 + Kp) s + Ki
Mp = 0.046;  tr = 0.01;
R = 10e3;  C = 1e-6;

xi = -log(Mp) / sqrt(pi^2 + log(Mp)^2);
wn = (pi - acos(xi)) / (tr * sqrt(1 - xi^2));

Kp = 2*xi*wn*R*C - 1;
Ki = R*C * wn^2;
end
