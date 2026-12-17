/**
 * Bibliography of the overview. Every entry comes from the single bibliography
 * of the thesis report (99-bibliografia.tex), rewritten in English and in the
 * style of the references section of an RFC.
 */
export interface Reference {
  key: string;
  text: string;
  url?: string;
}

const rfc = (n: number) => `https://www.rfc-editor.org/info/rfc${n}`;
const doi = (d: string) => `https://doi.org/${d}`;

export const normative: Reference[] = [
  { key: "RFC4158", text: 'Cooper, M., Dzambasow, Y., Hesse, P., Joseph, S. and R. Nicholas, "Internet X.509 Public Key Infrastructure: Certification Path Building", RFC 4158, September 2005.', url: rfc(4158) },
  { key: "RFC5280", text: 'Cooper, D., Santesson, S., Farrell, S., Boeyen, S., Housley, R. and W. Polk, "Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile", RFC 5280, May 2008.', url: rfc(5280) },
  { key: "RFC5652", text: 'Housley, R., "Cryptographic Message Syntax (CMS)", RFC 5652, September 2009.', url: rfc(5652) },
  { key: "RFC5914", text: 'Housley, R., Ashmore, S. and C. Wallace, "Trust Anchor Format", RFC 5914, June 2010.', url: rfc(5914) },
  { key: "RFC5937", text: 'Ashmore, S. and C. Wallace, "Using Trust Anchor Constraints during Certification Path Processing", RFC 5937, August 2010.', url: rfc(5937) },
  { key: "RFC6962", text: 'Laurie, B., Langley, A. and E. Kasper, "Certificate Transparency", RFC 6962, June 2013.', url: rfc(6962) },
  { key: "RFC9162", text: 'Laurie, B., Messeri, E. and R. Stradling, "Certificate Transparency Version 2.0", RFC 9162, December 2021.', url: rfc(9162) },
  { key: "RFC9549", text: 'Housley, R., "Internationalization Updates to RFC 5280", RFC 9549, March 2024.', url: rfc(9549) },
  { key: "RFC9608", text: 'Housley, R., Okubo, T. and J. Mandel, "No Revocation Available for X.509 Public Key Certificates", RFC 9608, June 2024.', url: rfc(9608) },
  { key: "RFC9618", text: 'Benjamin, D., "Updates to X.509 Policy Validation", RFC 9618, August 2024.', url: rfc(9618) },
  { key: "RFC10007", text: 'Bonnell, C., Ito, T. and T. Okubo, "Clarification to Processing Key Usage Values During Certificate Revocation List (CRL) Validation", RFC 10007, June 2026.', url: rfc(10007) },
  { key: "RFC9846", text: 'Rescorla, E., "The Transport Layer Security (TLS) Protocol Version 1.3", RFC 9846, July 2026.', url: rfc(9846) },
  { key: "FIPS204", text: 'National Institute of Standards and Technology, "Module-Lattice-Based Digital Signature Standard", FIPS PUB 204, August 2024.', url: doi("10.6028/NIST.FIPS.204") },
  { key: "SP800-57", text: 'Barker, E., "Recommendation for Key Management: Part 1 - General", NIST Special Publication 800-57 Part 1 Revision 5, May 2020.', url: doi("10.6028/NIST.SP.800-57pt1r5") },
];

export const informative: Reference[] = [
  { key: "Adukia2010", text: 'Adukia, S., "Certificate Path Validation in Bridge CA and Cross-Certification Environments", Microsoft Windows PKI team blog, 12 May 2010.', url: "https://learn.microsoft.com/en-us/archive/blogs/pki/certificate-path-validation-in-bridge-ca-and-cross-certification-environments" },
  { key: "Desrochers1988", text: 'Desrochers, M. and F. Soumis, "A generalized permanent labelling algorithm for the shortest path problem with time windows", INFOR, vol. 26, no. 3, pp. 191-212, 1988.', url: doi("10.1080/03155986.1988.11732063") },
  { key: "Dijkstra1959", text: 'Dijkstra, E. W., "A note on two problems in connexion with graphs", Numerische Mathematik, vol. 1, pp. 269-271, 1959.', url: doi("10.1007/BF01386390") },
  { key: "RFC10073", text: 'Ounsworth, M., Gray, J., Pala, M., Klaußner, J. and S. Fluhrer, "Composite Module-Lattice-Based Digital Signature Algorithm (ML-DSA) for Use in X.509 Public Key Infrastructure", RFC 10073, November 2026.', url: rfc(10073) },
  { key: "RFC9958", text: 'Banerjee, A., Reddy.K, T., Schoinianakis, D., Hollebeek, T. and M. Ounsworth, "Post-Quantum Cryptography for Engineers", RFC 9958, June 2026.', url: rfc(9958) },
  { key: "Hiller2020", text: 'Hiller, J., Amann, J. and O. Hohlfeld, "The boon and bane of cross-signing: Shedding light on a common practice in public key infrastructures", ACM CCS 2020, pp. 1289-1306.', url: doi("10.1145/3372297.3423345") },
  { key: "ARMOR2024", text: 'Debnath, J., Jenkins, C., Sun, Y., Chau, S. Y. and O. Chowdhury, "ARMOR: A formally verified implementation of X.509 certificate chain validation", IEEE Symposium on Security and Privacy 2024, pp. 1462-1480.', url: doi("10.1109/SP54263.2024.00220") },
  { key: "Verdict2025", text: 'Lin, Z. et al., "Towards practical, end-to-end formally verified X.509 certificate validators with Verdict", 34th USENIX Security Symposium, 2025, pp. 5035-5052.' },
  { key: "Gabow1976", text: 'Gabow, H. N., Maheshwari, S. N. and L. J. Osterweil, "On two problems in the generation of program test paths", IEEE Transactions on Software Engineering, vol. SE-2, no. 3, pp. 227-231, 1976.', url: doi("10.1109/TSE.1976.233819") },
  { key: "BZ2083449", text: 'Jackson, D. et al., "eMudhra: Private key compromise of Intermediate Certificates", Mozilla Bugzilla, bug 2083449, October 2026; final incident report in comment 82, 10 November 2026.', url: "https://bugzilla.mozilla.org/show_bug.cgi?id=2083449" },
  { key: "eMudhra2026", text: 'Jackson, D. and Chrome Root Program, "Compromised eMudhra Intermediate Certificates", Mozilla dev-security-policy list, 20 October 2026.', url: "https://groups.google.com/a/mozilla.org/g/dev-security-policy/c/0R3XLJL6FuE" },
  { key: "ETSI119612", text: 'ETSI, "Electronic Signatures and Trust Infrastructures (ESI); Trusted Lists", ETSI TS 119 612 V2.4.1, August 2025.' },
  { key: "F-PKI", text: 'Chuat, L., Krähenbühl, C., Mittal, P. and A. Perrig, "F-PKI: Enabling innovation and trust flexibility in the HTTPS public-key infrastructure", NDSS 2022.', url: doi("10.14722/ndss.2022.24241") },
  { key: "FIPS205", text: 'National Institute of Standards and Technology, "Stateless Hash-Based Digital Signature Standard", FIPS PUB 205, August 2024.', url: doi("10.6028/NIST.FIPS.205") },
  { key: "FPKI-PDVAL", text: 'General Services Administration, "Path Discovery and Validation", Federal PKI Playbooks, IDManagement.gov.', url: "https://playbooks.idmanagement.gov/fpki/pdval/" },
  { key: "Irnich2005", text: 'Irnich, S. and G. Desaulniers, "Shortest path problems with resource constraints", in Column Generation, Springer, pp. 33-65, 2005.', url: doi("10.1007/0-387-25486-2_2") },
  { key: "Joksch1966", text: 'Joksch, H. C., "The shortest route problem with constraints", Journal of Mathematical Analysis and Applications, vol. 14, no. 2, pp. 191-197, 1966.', url: doi("10.1016/0022-247X(66)90020-5") },
  { key: "Kakei2021", text: 'Kakei, S., Shiraishi, Y. and S. Saito, "Simplifying Dynamic Public Key Certificate Graph for Certification Path Building in Distributed Public Key Infrastructure", ICTC 2021, pp. 545-550.', url: doi("10.1109/ICTC52510.2021.9620853") },
  { key: "KuboSato2010", text: 'Kubo, A. and H. Sato, "Design of graded trusts by using dynamic path validation", Trust Management IV (IFIPTM 2010), IFIP AICT vol. 321, Springer, pp. 172-183.', url: doi("10.1007/978-3-642-13446-3_12") },
  { key: "Lloyd2002", text: 'Lloyd, S., "Understanding Certification Path Construction", white paper, PKI Forum, September 2002.' },
  { key: "LopezMillan", text: 'López Millán, G., Gil Pérez, M., Martínez Pérez, G. and A. F. Gómez Skarmeta, "PKI-based trust management in inter-domain scenarios", Computers & Security, vol. 29, no. 2, pp. 278-290, March 2010.', url: doi("10.1016/j.cose.2009.08.004") },
  { key: "NISTIR8547", text: 'Moody, D., Perlner, R., Regenscheid, A., Robinson, A. and D. Cooper, "Transition to Post-Quantum Cryptography Standards", NIST IR 8547, October 2026.', url: doi("10.6028/NIST.IR.8547") },
  { key: "RFC3647", text: 'Chokhani, S., Ford, W., Sabett, R., Merrill, C. and S. Wu, "Internet X.509 Public Key Infrastructure Certificate Policy and Certification Practices Framework", RFC 3647, November 2003.', url: rfc(3647) },
  { key: "RFC5055", text: 'Freeman, T., Housley, R., Malpani, A., Cooper, D. and W. Polk, "Server-Based Certificate Validation Protocol (SCVP)", RFC 5055, December 2007.', url: rfc(5055) },
  { key: "RFC6960", text: 'Santesson, S., Myers, M., Ankney, R., Malpani, A., Galperin, S. and C. Adams, "X.509 Internet Public Key Infrastructure Online Certificate Status Protocol - OCSP", RFC 6960, June 2013.', url: rfc(6960) },
  { key: "RFC7426", text: 'Haleplidis, E., Pentikousis, K., Denazis, S., Hadi Salim, J., Meyer, D. and O. Koufopavlou, "Software-Defined Networking (SDN): Layers and Architecture Terminology", RFC 7426, January 2015.', url: rfc(7426) },
  { key: "RFC8933", text: 'Housley, R., "Update to the Cryptographic Message Syntax (CMS) for Algorithm Identifier Protection", RFC 8933, October 2020.', url: rfc(8933) },
  { key: "RFC9794", text: 'Driscoll, F., Parsons, M. and B. Hale, "Terminology for Post-Quantum Traditional Hybrid Schemes", RFC 9794, June 2025.', url: rfc(9794) },
  { key: "RFC9810", text: 'Brockhaus, H., von Oheimb, D., Ounsworth, M. and J. Gray, "Internet X.509 Public Key Infrastructure -- Certificate Management Protocol (CMP)", RFC 9810, July 2025.', url: rfc(9810) },
  { key: "RFC9881", text: 'Massimo, J., Kampanakis, P., Turner, S. and B. E. Westerbaan, "Internet X.509 Public Key Infrastructure -- Algorithm Identifiers for the Module-Lattice-Based Digital Signature Algorithm (ML-DSA)", RFC 9881, October 2025.', url: rfc(9881) },
  { key: "RFC9882", text: 'Salter, B., Raine, A. and D. Van Geest, "Use of the ML-DSA Signature Algorithm in the Cryptographic Message Syntax (CMS)", RFC 9882, October 2025.', url: rfc(9882) },
  { key: "RifaPous2007", text: 'Rifà-Pous, H. and J. Herrera-Joancomartí, "An interdomain PKI model based on trust lists", Public Key Infrastructure (EuroPKI 2007), LNCS vol. 4582, Springer, pp. 49-64.', url: doi("10.1007/978-3-540-73408-6_4") },
  { key: "SP800-207", text: 'Rose, S., Borchert, O., Mitchell, S. and S. Connelly, "Zero Trust Architecture", NIST Special Publication 800-207, August 2020.', url: doi("10.6028/NIST.SP.800-207") },
  { key: "StaticCT", text: 'C2SP, "The Static Certificate Transparency API", version v1.1.0, 20 March 2026.', url: "https://c2sp.org/static-ct-api" },
  { key: "NIS-PQC", text: 'NIS Cooperation Group, "A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography", Part 1, version 1.1, European Commission, June 2025.', url: "https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography" },
  { key: "CCN-Roadmap", text: 'Centro Criptológico Nacional, "Hoja de ruta de la transición a criptografía postcuántica en España" (Roadmap for the transition to post-quantum cryptography in Spain), November 2026.' },
  { key: "CCN-STIC-221", text: 'Centro Criptológico Nacional, "Guía de mecanismos criptográficos autorizados por el CCN" (Cryptographic mechanisms authorised by the CCN), CCN-STIC 221, version 3.0, November 2026.' },
  { key: "CCN-STIC-807", text: 'Centro Criptológico Nacional, "Criptología de empleo en el Esquema Nacional de Seguridad" (Cryptology for use in the National Security Framework), CCN-STIC 807, November 2026.' },
  { key: "CQRP", text: 'Chrome Root Program, "Chrome Quantum-resistant Root Program Policy", version 1.0.0, 4 December 2026.', url: "https://googlechrome.github.io/chromerootprogram/cqrp/policy" },
  { key: "CNSA2-FAQ", text: 'National Security Agency, "Commercial National Security Algorithm Suite 2.0 and Quantum Computing Frequently Asked Questions", Cybersecurity Information Sheet U/OO/6072712-26, version 2.2, October 2026.', url: "https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF" },
  { key: "Doynov2026", text: 'Doynov, R. and A. Shestakov, "Making ML-DSA Work for Machine-to-Machine mTLS: Field notes from an end-to-end post-quantum PKI", PKI Consortium Post-Quantum Cryptography Conference, Amsterdam, 3 December 2026.' },
  { key: "Paul2022", text: 'Paul, S., Kuzovkova, Y., Lahr, N. and R. Niederhagen, "Mixed certificate chains for the transition to post-quantum authentication in TLS 1.3", ACM ASIA CCS 2022, pp. 727-740.', url: doi("10.1145/3488932.3497755") },
  { key: "RFC8879", text: 'Ghedini, A. and V. Vasiliev, "TLS Certificate Compression", RFC 8879, December 2020.', url: rfc(8879) },
  { key: "MTC", text: 'Benjamin, D., O\'Brien, D., Westerbaan, B. E., Valenta, L. and F. Valsorda, "Merkle Tree Certificates", Internet-Draft draft-ietf-plants-merkle-tree-certs-09, December 2026, work in progress.', url: "https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/" },
  { key: "WorldBank", text: 'Tullis, C. and D. Black, "Public Key Infrastructure: Implementing High-Trust Electronic Signatures", Digital Public Infrastructure Policy Note Series, World Bank, December 2024.' },
];

/**
 * The works this page cites, in the order in which it first cites them. As
 * in the thesis report, each one is cited by its number in brackets, and the
 * list of references follows this order.
 */
export const cited: string[] = [
  "Hiller2020",
  "BZ2083449",
  "WorldBank",
  "FPKI-PDVAL",
  "NISTIR8547",
  "NIS-PQC",
  "CCN-Roadmap",
  "CQRP",
  "CNSA2-FAQ",
  "CCN-STIC-221",
  "RFC9794",
  "RFC10073",
  "FIPS204",
  "RFC5280",
  "RFC4158",
  "RFC5055",
  "ARMOR2024",
  "Verdict2025",
  "F-PKI",
  "RFC9162",
  "Paul2022",
  "RFC8879",
  "MTC",
  "RFC9618",
  "RFC9608",
  "RFC10007",
  "CCN-STIC-807",
  "Doynov2026",
  "Gabow1976",
  "RFC9810",
  "RFC6962",
];

/** The number of a cited work, starting at 1. */
export function citeNum(key: string): number {
  const i = cited.indexOf(key);
  if (i < 0) throw new Error(`Reference not in the cited list: ${key}`);
  return i + 1;
}

/** A citation as HTML, for captions written as strings. */
export const cite = (key: string): string => `<a href="#ref-${key}">[${citeNum(key)}]</a>`;
