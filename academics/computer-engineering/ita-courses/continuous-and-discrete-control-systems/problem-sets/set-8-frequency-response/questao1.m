function y = questao1(w, Ad, phid, Kp, Kd, m, b)
% PD loop on the plant 1/(s (m s + b)), input disturbance d(t) = Ad sin(w t + phid),
% zero reference:  Y/D = 1 / (m s^2 + (b + Kd) s + Kp).
% Sinusoidal steady state: amplitude * |H(jw)|, phase + angle(H(jw)).
re = Kp - m*w^2;
im = (b + Kd)*w;
H = 1 / (re + 1j*im);                         % H(jw)
y = @(t) Ad * abs(H) * sin(w*t + phid + angle(H));
end
