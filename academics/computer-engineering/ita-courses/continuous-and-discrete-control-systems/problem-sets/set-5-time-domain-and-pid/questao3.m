function [Kp, Ki] = questao3(wn, xi, L, R)
% Current loop of a motor (RL circuit, back-EMF ignored) with a PI controller.
% Closed loop: L s^2 + (R + Kp) s + Ki  ->  match with L (s^2 + 2 xi wn s + wn^2)
Kp = 2*xi*wn*L - R;
Ki = L * wn^2;
end
