function [eInf, tr, ts] = questao4()
% Gf = 600 / ((s+10)(s+20)(s^2 + 2s + 4)),  dominant pair: wn = 2, xi = 0.5
eInf = 1 - 600 / (10 * 20 * 4);       % 1 - DC gain = 0.25
wn = 2;  xi = 0.5;
tr = (2.16*xi + 0.6) / wn;            % 10%-90% rise time, about 0.84 s
ts = 4 / (xi * wn);                   % 2% settling time, about 4 s
end
