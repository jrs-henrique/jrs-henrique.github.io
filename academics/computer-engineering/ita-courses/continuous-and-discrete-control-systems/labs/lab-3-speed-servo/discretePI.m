function y = preFiltro(u, ya, Kp, Ki, T)
% Discrete prefilter F(s) = a/(s+a), a = Ki/Kp (backward difference).
% u: current input u[k], ya: previous output y[k-1].
a = Ki / Kp;
y = 1 / (1 + a*T) * (ya + a*T*u);
end


function u = compensador(e, ea, ua, Kp, Ki, T, Vmax)
% Discrete PI (trapezoidal integral) with anti-windup by clamping u[k].
% e: error e[k], ea: previous error e[k-1], ua: previous command u[k-1].
u = ua + (Kp + Ki*T/2)*e + (-Kp + Ki*T/2)*ea;

% Anti-windup: the clamped value is what is stored as u[k-1]
if u < -Vmax
    u = -Vmax;
end
if u > Vmax
    u = Vmax;
end
end
