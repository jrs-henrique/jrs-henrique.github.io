function erroRegime = questao2(m, b, Kp, Ki)
% Cruise control with a PI controller and a ramp disturbance D(s) = 1/s^2.
% E(s) = -s / (m s^2 + (b + Kp) s + Ki) * D(s)  ->  e_inf = -1/Ki
erroRegime = -1 / Ki;
end
