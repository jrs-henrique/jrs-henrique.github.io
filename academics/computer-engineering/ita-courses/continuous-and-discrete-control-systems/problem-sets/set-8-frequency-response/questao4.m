function [Kmin, Kmax] = questao4()
% P control of G = 1/(m s + b), measurement noise at the output.
m = 1000;  b = 50;
% e_inf = 1/(1 + K/b) <= 0.1   ->   K >= 9 b
Kmin = 9 * b;                          % 450
% |GN(jw)| = K / |j m w + b + K| <= 0.1 at w = 10 rad/s
%   K^2 <= 0.01 ((b+K)^2 + (m w)^2)  ->  0.99 K^2 - 0.02 b K - 0.01 (b^2 + (m w)^2) <= 0
w = 10;
a2 = 0.99;  a1 = -0.02*b;  a0 = -0.01*(b^2 + (m*w)^2);
Kmax = (-a1 + sqrt(a1^2 - 4*a2*a0)) / (2*a2);   % 1005.6
end
