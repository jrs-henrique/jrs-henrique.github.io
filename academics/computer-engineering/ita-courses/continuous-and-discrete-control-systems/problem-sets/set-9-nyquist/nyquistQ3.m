function nyquistQ3()
% Nyquist plot of G(s) = 1 / ((s+1)(s^2+4)), poles on the imaginary axis at +-2j,
% bypassed with semicircles of radius r = 1/32.
G = @(s) 1 ./ ((s + 1) .* (s.^2 + 4));
r = 1/32;
th = -pi/2 : 1e-3 : pi/2;

figure; hold on;
w = 2 + r : 1e-3 : 1000;
plot(real(G(1j*w)),  imag(G(1j*w)),  'b', 'LineWidth', 2);   % C1
plot(real(G(1j*w)), -imag(G(1j*w)),  'r', 'LineWidth', 2);   % C2 (mirror)
plot(real(G(1000*exp(-1j*th))), imag(G(1000*exp(-1j*th))), 'g', 'LineWidth', 2);  % C3, big arc
s4 = 2j + r*exp(1j*th);                                       % C4, detour around +2j
plot(real(G(s4)), imag(G(s4)), 'm', 'LineWidth', 2);
s5 = -2j + r*exp(1j*th);                                      % C5, detour around -2j
plot(real(G(s5)), imag(G(s5)), 'k', 'LineWidth', 2);
w = -2 + r : 1e-3 : 2 - r;
plot(real(G(1j*w)), imag(G(1j*w)), 'c', 'LineWidth', 2);      % C6, between the poles

axis equal; grid on; xlim([-6 6]); ylim([-5 5]);
legend('C1', 'C2', 'C3', 'C4', 'C5', 'C6');
xlabel('Re'); ylabel('Im');
end
