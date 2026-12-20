function [F, C] = questao4()
% PD controller + prefilter for a car position loop, plant 1/(m s^2 + b s).
% Closed loop: m s^2 + (b + Kd) s + Kp
m = 1000;  b = 50;
wn = 2*pi*2;  xi = 0.6;

Kp = m * wn^2;
Kd = 2*xi*wn*m - b;

C = tf([Kd, Kp], 1);        % PD: Kd*s + Kp  (improper, as a pure PD is)
F = tf(Kp, [Kd, Kp]);       % prefilter cancels the PD zero
end
