function K = questao3()
% G(s) = 5 / (s (s+2)(s+10)),  Mp = 4.32%  ->  xi = 0.7071  (poles at +-45 deg).
% Characteristic polynomial: s^3 + 12 s^2 + 20 s + 5K = (s^2 + 2a s + 2a^2)(s + r)
%   r + 2a = 12,   2a^2 + 2 a r = 20,   2 a^2 r = 5K
% Eliminating r:  a^2 - 12 a + 10 = 0  ->  a = 6 - sqrt(26)  (the root with r > 0)
a = 6 - sqrt(26);
r = 12 - 2*a;
K = 2*a^2*r / 5;        % 3.311
end
