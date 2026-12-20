function limites = questao1()
% Loop gain K * 5 / ((s+2)(s+3)(s+4)).
% Characteristic polynomial: s^3 + 9 s^2 + 26 s + (24 + 5K)
% Routh:  9*26 > 24 + 5K   and   24 + 5K > 0   ->   -24/5 < K < 42
limites = [-24/5, (9*26 - 24)/5];
end
