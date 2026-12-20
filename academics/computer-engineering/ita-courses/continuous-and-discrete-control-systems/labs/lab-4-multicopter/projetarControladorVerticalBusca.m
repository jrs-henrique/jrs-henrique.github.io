function controlador = projetarControladorVerticalBusca(requisitos, planta)
% Analytic design refined by a brute-force search over the DESIGN requirements.
N = 20;
trs = linspace(0.8 * requisitos.tr, 1.2 * requisitos.tr, N);
Mps = linspace(0.8 * requisitos.Mp, 1.2 * requisitos.Mp, N);

minJ = inf;
for i = 1:N
    for j = 1:N
        req.tr = trs(i);
        req.Mp = Mps(j);
        c = projetarControladorVerticalAnalitico(req, planta);
        malha = obterMalhaVertical(c, planta);

        % Real rise time and overshoot of the simulated step response
        info = stepinfo(malha, 'RiseTimeLimits', [0, 1]);
        tr_ij = info.RiseTime;
        Mp_ij = info.Overshoot / 100;

        J_ij = abs(requisitos.tr - tr_ij) / requisitos.tr ...
             + abs(requisitos.Mp - Mp_ij) / requisitos.Mp;
        if J_ij < minJ
            minJ = J_ij;
            best = [i, j];
        end
    end
end

req.tr = trs(best(1));
req.Mp = Mps(best(2));
controlador = projetarControladorVerticalAnalitico(req, planta);

end
