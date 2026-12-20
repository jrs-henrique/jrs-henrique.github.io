function controlador = projetarControladorHorizontalAnalitico(requisitos, planta)
% Horizontal loop, ignoring the pitch loop (Gf_theta = 1): the plant is g/s^2,
% so the gains are those of the vertical loop with m replaced by 1/g.

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));
g  = planta.g;

controlador.Kd = 7*xi*wn / g;
controlador.Kp = (10*xi^2*wn^2 + wn^2) / g;
controlador.Ki = 5*xi*wn^3 / g;

end
