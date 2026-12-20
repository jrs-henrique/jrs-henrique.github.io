function [phi, im, K] = questao1()
% G(s) = 10 / ((s^2 + 2s + 2)(s + 10)).  Departure from the pole -1 + j:
%   phi = 180 - (angle from -1-j: 90) - (angle from -10: atan(1/9) = 6.34)
phi = 180 - 90 - atand(1/9);          % 83.66 deg
% Characteristic polynomial: s^3 + 12 s^2 + 22 s + (20 + 10K)
% Routh: 12*22 = 20 + 10K  ->  K = 24.4,  crossing at w = sqrt(22)
K  = (12*22 - 20) / 10;
im = sqrt(22);                        % 4.69
end
