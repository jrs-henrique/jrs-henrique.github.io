function x = questao4(m, b, Kp, Kv, t)
% Response of the nested P + V position loop to a unit ramp xr(t) = t.
% m x'' + (b + Kv) x' + Kp Kv x = Kp Kv xr
sys = tf(Kp*Kv, [m, b + Kv, Kp*Kv]);
x = lsim(sys, t, t);     % input = ramp, time vector = t
end
