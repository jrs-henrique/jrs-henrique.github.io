function [magnitude, fase] = questao3(sys, w)
% Asymptotic ("hand sketch") Bode approximation for a system with only real
% zeros and poles in the left half-plane.
% magnitude in dB: corner at |a|, slope +-20 dB/dec afterwards
% phase in degrees: straight line from 0.1|a| to 10|a| (+-45 deg/dec)
[z, p, k] = zpkdata(sys, 'v');

g0 = k * prod(z) / prod(p);                   % DC gain (real)
dc = 20 * log10(abs(g0));
ph0 = 180 * (g0 < 0);                         % a negative gain adds 180 deg

magnitude = zeros(size(w));
fase = zeros(size(w));
for i = 1:length(w)
    wi = w(i);
    mag = dc;
    ph = ph0;
    for a = abs(real(z))'
        if wi >= a, mag = mag + 20*log10(wi/a); end
        ph = ph + 90 * min(max(log10(wi/(0.1*a)) / 2, 0), 1);
    end
    for a = abs(real(p))'
        if wi >= a, mag = mag - 20*log10(wi/a); end
        ph = ph - 90 * min(max(log10(wi/(0.1*a)) / 2, 0), 1);
    end
    magnitude(i) = mag;
    fase(i) = ph;
end
end
