function x = questao2()
% x'' + 6x' + 18x = 18,  x(0) = 1, x'(0) = 3
% X(s) = (s^2 + 9s + 18) / (s (s^2 + 6s + 18)) = 1/s + 3 / ((s+3)^2 + 9)
x = @(t) 1 + exp(-3*t) .* sin(3*t);
end
