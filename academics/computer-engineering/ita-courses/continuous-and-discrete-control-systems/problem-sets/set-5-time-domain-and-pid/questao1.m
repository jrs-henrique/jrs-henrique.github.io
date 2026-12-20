function [p1, p2] = questao1(tr, Mp)
% Poles of an underdamped standard 2nd-order system from the rise time
% (0 to 100%) and the overshoot:  p = -sigma +- j*wd
xi = -log(Mp) / sqrt(pi^2 + log(Mp)^2);
wd = (pi - acos(xi)) / tr;
wn = wd / sqrt(1 - xi^2);
sigma = xi * wn;
p1 = -sigma + wd*1i;
p2 = -sigma - wd*1i;
end
