function [Kp, Ki] = questao4()
% PI on the cruise control G = 1/(m s + b): m s^2 + (b + Kp) s + Ki
m = 1000;  b = 50;
wn = 6;  xi = 0.7;
Kp = 2*xi*wn*m - b;     % 8350
Ki = m * wn^2;          % 36000
end
