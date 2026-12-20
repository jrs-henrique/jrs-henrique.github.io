function [phi, sAst, K] = questao2()
% G(s) = (1/10) (s + 10) / (s^2 + 2s + 2).  Departure from -1 + j:
%   phi = 180 + (angle from the zero at -10: 6.34) - (angle from -1-j: 90)
phi = 180 + atand(1/9) - 90;          % 96.34 deg
% Arrival point on the real axis: d/ds [ (s^2+2s+2)/(s+10) ] = 0
%   s^2 + 20 s + 18 = 0  ->  s = -10 - sqrt(82)  (the one left of the zero)
sAst = -10 - sqrt(82);                % -19.06
K = -10 * (sAst^2 + 2*sAst + 2) / (sAst + 10);   % 361.1
end
