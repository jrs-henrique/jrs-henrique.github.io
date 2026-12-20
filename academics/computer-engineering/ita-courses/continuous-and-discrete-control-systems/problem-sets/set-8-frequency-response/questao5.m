function [Kp, Kpsi] = questao5()
% Line follower with v = 1 m/s:  G(s) = Kp Kpsi / (s^2 + Kpsi s + Kp Kpsi)
% Mr = 1 / (2 xi sqrt(1 - xi^2)) = 0.3546 dB  ->  xi = 0.6
% wb = wn sqrt(1 - 2 xi^2 + sqrt(4 xi^4 - 4 xi^2 + 2)) = 6 rad/s
xi = 0.6;
wn = 6 / sqrt(1 - 2*xi^2 + sqrt(4*xi^4 - 4*xi^2 + 2));    % 5.2254
Kp = wn / (2*xi);        % 4.354
Kpsi = 2*xi*wn;          % 6.270
end
