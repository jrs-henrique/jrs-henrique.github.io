function f = questao1()
% F(s) = (3s + 5) / (s^3 + 4s^2 + 5s + 2) = (3s + 5) / ((s+1)^2 (s+2))
% Partial fractions:  F = -1/(s+2) + 1/(s+1) + 2/(s+1)^2
f = @(t) -exp(-2*t) + exp(-t) + 2*t.*exp(-t);
end
