% Root locus with respect to the parameter a of G(s) = 10 (s + a) / (s (s+1)(s+2)).
% 1 + G = 0  <=>  s(s+1)(s+2) + 10 s + 10 a = 0  <=>  1 + a * 10 / (s (s^2 + 3s + 12)) = 0
s = tf('s');
L = 10 / (s * (s^2 + 3*s + 12));
rlocus(L);
grid on;
saveas(gcf, 'questao5.png');
