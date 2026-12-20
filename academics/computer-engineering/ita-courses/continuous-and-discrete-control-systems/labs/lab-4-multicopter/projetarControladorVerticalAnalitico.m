function controlador = projetarControladorVerticalAnalitico(requisitos, planta)
% Vertical loop: PID on 1/(m s^2). Closed-loop polynomial m s^3 + Kd s^2 + Kp s + Ki
% matched with (s^2 + 2 xi wn s + wn^2)(s + 5 xi wn)  [dominant complex pair].

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));
m  = planta.m;

controlador.Kd = 7*xi*wn*m;
controlador.Kp = (10*xi^2*wn^2 + wn^2)*m;
controlador.Ki = 5*xi*wn^3*m;

end
