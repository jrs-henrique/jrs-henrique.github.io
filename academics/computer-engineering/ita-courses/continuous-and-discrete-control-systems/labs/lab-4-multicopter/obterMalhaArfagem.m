function dinamica = obterMalhaArfagem(controlador, planta)
% Closed-loop transfer function of the pitch loop, Theta/Theta_r.
Kp = controlador.Kp;  Kv = controlador.Kv;
dinamica = tf(Kp*Kv, [planta.J, Kv, Kp*Kv]);
end
