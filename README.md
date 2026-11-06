# City Office — A'Space OS V5 (CubeFarm × Agent-Office)

Métropole 3D unifiée déployable sur **Vercel** et synchronisée avec **A'Space OS V5**.

## 1. Architecture Topologique Concentrique

- **Rayon 0 à 24 (Cœur Central CubeFarm)** : Citadelle Voxel, Monolithe A0 Amadeus (7D) et les parcelles des 8 Domaines de Vie (`LD01..LD08`).
- **Rayon 28 à 38 (Boucle Routière Agent-Office)** : Boulevard périphérique où circulent les véhicules matérialisant en temps réel les flux MCP (`search_nodes`), les requêtes d'inférence frugale et les pipelines commerciaux.
- **Rayon 44 à 80 (Couronne Périphérique FKB)** : 7 districts urbains modélisant les pôles autonomes (`FKB00_Runtime`, `FKB01_Inference`, `FKB02_Memory`, `FKB03_3DWorlds`, `FKB04_Tools_Anything`, `FKB06_Video_SaaS`, `FKB07_Money_Maker`).

## 2. Déploiement Vercel

```bash
# Build local
npm install
npm run build

# Déploiement Vercel (dist/)
vercel deploy --prod
```

## 3. Mise en Orbite Satellite

- Dépôt satellite : [https://github.com/Amdkn/city-office](https://github.com/Amdkn/city-office)
- Domaine Vercel : `https://city.aspaceos.tech`
