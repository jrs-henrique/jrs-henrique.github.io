function controlador = projetarControladorArfagem(requisitos, planta)
% Pitch loop: P + V controller.  G(s) = Kp*Kv / (J*s^2 + Kv*s + Kp*Kv)
% Matching with s^2 + 2*xi*wn*s + wn^2:  Kv = 2*xi*wn*J,  Kp = wn/(2*xi).

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));

controlador.Kv = 2*xi*wn*planta.J;
controlador.Kp = wn / (2*xi);

end
